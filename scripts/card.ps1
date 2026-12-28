# theme-hud: the animated card at the end of a turn, drawn with WPF.
# The one argument is base64 UTF-8 JSON (CardData in hooks/card.ts): data, never code.
# Exit 0: the card was shown. Any other code: no card, the mod sends a Windows toast.
# Keep this file ASCII: Windows PowerShell reads a script with no BOM as ANSI.
$script:shown = $false
$script:follow = $null
$slot = $null
try {
  $ErrorActionPreference = 'Stop'
  $data = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($args[0])) | ConvertFrom-Json

  Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase, System.Windows.Forms
  # Compiled, because PowerShell is slow enough on the drawing thread to drop frames.
  Add-Type -ReferencedAssemblies PresentationFramework, PresentationCore, WindowsBase, System.Xaml -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Animation;
// Animations made before the card shows, then started together in one frame.
public class ThemeHudMotion {
  readonly List<Action> starts = new List<Action>();
  readonly List<Action> stops = new List<Action>();
  public void Add(IAnimatable target, DependencyProperty property, AnimationTimeline animation) {
    animation.Freeze();
    starts.Add(() => target.BeginAnimation(property, animation));
    stops.Add(() => target.BeginAnimation(property, null));
  }
  public void Start() { foreach (var start in starts) start(); }
  public void Stop() { foreach (var stop in stops) stop(); }
}
// Counts the frames that the computer draws. When it cannot keep up, the effects that
// redraw the whole card stop, and the card itself moves smoothly again.
public class ThemeHudPace {
  const double SlowMs = 24, HitchMs = 60;
  const int MinFrames = 6, WindowMs = 400;
  readonly ThemeHudMotion heavy;
  readonly UIElement confetti;
  TimeSpan last = TimeSpan.MinValue, from;
  int frames, hitches;
  public bool IsCalm;
  public ThemeHudPace(ThemeHudMotion heavy, UIElement confetti) { this.heavy = heavy; this.confetti = confetti; }
  public void Start() { CompositionTarget.Rendering += Count; }
  public void Calm() {
    if (IsCalm) return;
    IsCalm = true;
    CompositionTarget.Rendering -= Count;
    heavy.Stop();
    confetti.Visibility = Visibility.Collapsed;
  }
  void Count(object sender, EventArgs e) {
    var now = ((RenderingEventArgs)e).RenderingTime;
    if (now == last) return;
    if (last == TimeSpan.MinValue) { last = from = now; return; }
    if ((now - last).TotalMilliseconds > HitchMs) hitches++;
    last = now;
    frames++;
    var passed = (now - from).TotalMilliseconds;
    if (passed < WindowMs || frames < MinFrames && hitches < 2) return;
    if (passed / frames > SlowMs || hitches > 1) Calm();
    from = now; frames = 0; hitches = 0;
  }
}
public static class ThemeHudDesktop {
  [StructLayout(LayoutKind.Sequential)] public struct Box { public int Left, Top, Right, Bottom; }
  delegate bool Visit(IntPtr window, IntPtr data);
  [DllImport("user32.dll")] static extern bool EnumWindows(Visit visit, IntPtr data);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr window, out Box box);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr window, int index);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int size);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr window, int key, out int value, int size);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("shell32.dll")] public static extern int SHQueryUserNotificationState(out int state);
  const int ExStyle = -20, Topmost = 0x8, ClickThrough = 0x20, Cloaked = 14;
  // Pop-ups of other programs: small, visible, always-on-top windows.
  static List<Box> Popups(string ownTitle, int maxWidth, int maxHeight) {
    var found = new List<Box>();
    EnumWindows((window, data) => {
      int style = GetWindowLong(window, ExStyle), cloaked;
      Box box;
      if (!IsWindowVisible(window) || (style & Topmost) == 0 || (style & ClickThrough) != 0) return true;
      if (DwmGetWindowAttribute(window, Cloaked, out cloaked, 4) == 0 && cloaked != 0) return true;
      if (!GetWindowRect(window, out box)) return true;
      int width = box.Right - box.Left, height = box.Bottom - box.Top;
      if (width < 40 || height < 30 || width > maxWidth || height > maxHeight) return true;
      var title = new StringBuilder(64);
      GetWindowText(window, title, title.Capacity);
      if (title.ToString() != ownTitle) found.Add(box);
      return true;
    }, IntPtr.Zero);
    return found;
  }
  // How far to raise the stack, in pixels, so that its lowest card (from low to high
  // above the bottom of the area) is above the pop-ups in that corner.
  public static double Lift(string ownTitle, Box area, double left, double low, double high) {
    var boxes = Popups(ownTitle, (area.Right - area.Left) / 2, (area.Bottom - area.Top) / 2);
    boxes.Sort((a, b) => b.Bottom.CompareTo(a.Bottom));
    double lift = 0;
    foreach (var box in boxes) {
      if (box.Right <= left || box.Left >= area.Right || box.Top >= area.Bottom || box.Bottom <= area.Top) continue;
      double bottom = area.Bottom - lift;
      if (box.Bottom > bottom - high && box.Top < bottom - low) lift = area.Bottom - box.Top - low / 2;
    }
    return Math.Max(0, lift);
  }
  // Looks for pop-ups on another thread: the search is too slow for the drawing thread.
  public static Timer Follow(Window card, Func<double> find, double top, double lift, int everyMs) {
    int busy = 0;
    return new Timer(state => {
      if (Interlocked.Exchange(ref busy, 1) == 1) return;
      try {
        double next = find();
        if (Math.Abs(next - lift) < 1) return;
        lift = next;
        card.Dispatcher.BeginInvoke(new Action(() => {
          var glide = new DoubleAnimation(top - next, TimeSpan.FromMilliseconds(300));
          glide.EasingFunction = new CubicEase();
          card.BeginAnimation(Window.TopProperty, glide);
        }));
      } finally { Interlocked.Exchange(ref busy, 0); }
    }, null, everyMs, everyMs);
  }
  // The lift in WPF units; 0 when there is no room above.
  public static Func<double> Finder(string ownTitle, Box area, double zoom, double stackHeight) {
    return () => {
      double lift = Lift(ownTitle, area, area.Right - 434 * zoom, 24 * zoom, 156 * zoom);
      return lift + stackHeight * zoom > area.Bottom - area.Top ? 0 : lift / zoom;
    };
  }
}
'@

  # In Do Not Disturb (also set by Windows for games and full-screen apps), a Windows
  # toast goes silently to the notification center. A card would cover the screen.
  # A screen snip also sets it, for a moment: wait for that to end.
  $null = [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime]
  function Test-Quiet {
    $mode = $null
    try { $mode = [Windows.UI.Notifications.ToastNotificationManager]::GetDefault().NotificationMode } catch { $mode = $null }
    if ($null -ne $mode) { return [int]$mode -ne 0 }
    # Windows 10 has no NotificationMode. 5 = notifications are accepted.
    $state = 5
    $null = [ThemeHudDesktop]::SHQueryUserNotificationState([ref]$state)
    $state -ne 5
  }
  $wait = [Diagnostics.Stopwatch]::StartNew()
  while (Test-Quiet) {
    if ($wait.ElapsedMilliseconds -ge 8000) { exit 2 }
    Start-Sleep -Milliseconds 400
  }

  # Cards of several sessions stack: each one holds a numbered slot while it is open.
  $row = -1
  foreach ($i in 0..3) {
    $isNew = $false
    $mutex = New-Object Threading.Mutex($true, "ThemeHudCard$i", [ref]$isNew)
    if ($isNew) { $slot = $mutex; $row = $i; break }
    $mutex.Dispose()
  }
  if ($row -lt 0) { exit 3 }

  [xml]$xaml = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="ThemeHudCard" Width="470" Height="380" WindowStyle="None" AllowsTransparency="True" Background="Transparent"
        Topmost="True" ShowActivated="False" ShowInTaskbar="False" ResizeMode="NoResize"
        FontFamily="Segoe UI Variable Display, Segoe UI" UseLayoutRounding="True">
  <Grid>
    <Grid x:Name="Card" Width="410" Height="132" Margin="0,0,24,24" HorizontalAlignment="Right" VerticalAlignment="Bottom"
          RenderTransformOrigin="0.5,0.5" Cursor="Hand">
      <Grid.RenderTransform>
        <TransformGroup><ScaleTransform x:Name="CardScale"/><TranslateTransform x:Name="CardMove"/></TransformGroup>
      </Grid.RenderTransform>
      <Border x:Name="Glow" CornerRadius="22" Margin="2" Opacity="0.5">
        <Border.CacheMode><BitmapCache/></Border.CacheMode>
        <Border.Effect><BlurEffect Radius="26"/></Border.Effect>
      </Border>
      <Border x:Name="Rim" CornerRadius="20"/>
      <Border CornerRadius="18" Margin="2" Background="#FF12101C"/>
      <Border x:Name="Aura" CornerRadius="18" Margin="2"><Border.CacheMode><BitmapCache/></Border.CacheMode></Border>
      <Grid Margin="2">
        <Grid.Clip><RectangleGeometry RadiusX="18" RadiusY="18" Rect="0,0,406,128"/></Grid.Clip>
        <Rectangle x:Name="Shine" Width="90" HorizontalAlignment="Left" IsHitTestVisible="False">
          <Rectangle.Fill>
            <LinearGradientBrush StartPoint="0,0" EndPoint="1,0">
              <GradientStop Color="#00FFFFFF" Offset="0"/><GradientStop Color="#40FFFFFF" Offset="0.5"/><GradientStop Color="#00FFFFFF" Offset="1"/>
            </LinearGradientBrush>
          </Rectangle.Fill>
          <Rectangle.RenderTransform>
            <TransformGroup><SkewTransform AngleX="-20"/><TranslateTransform x:Name="ShineMove" X="-160"/></TransformGroup>
          </Rectangle.RenderTransform>
        </Rectangle>
        <Grid Margin="16,12,18,14">
          <Grid.ColumnDefinitions><ColumnDefinition Width="84"/><ColumnDefinition/></Grid.ColumnDefinitions>
          <Ellipse x:Name="Halo" Width="84" Height="84" HorizontalAlignment="Left" RenderTransformOrigin="0.5,0.5">
            <Ellipse.CacheMode><BitmapCache/></Ellipse.CacheMode>
            <Ellipse.RenderTransform><ScaleTransform x:Name="HaloScale"/></Ellipse.RenderTransform>
          </Ellipse>
          <Image x:Name="Hero" Width="60" Height="60" HorizontalAlignment="Left" Margin="12,0,0,0" RenderTransformOrigin="0.5,0.6"
                 RenderOptions.BitmapScalingMode="HighQuality">
            <Image.CacheMode><BitmapCache RenderAtScale="2"/></Image.CacheMode>
            <Image.RenderTransform>
              <TransformGroup><ScaleTransform x:Name="HeroScale"/><RotateTransform x:Name="HeroTurn"/><TranslateTransform x:Name="HeroMove"/></TransformGroup>
            </Image.RenderTransform>
          </Image>
          <StackPanel Grid.Column="1" VerticalAlignment="Center" Margin="12,0,0,0">
            <StackPanel Orientation="Horizontal">
              <Image x:Name="Icon" Width="14" Height="14" Margin="0,0,6,0" RenderOptions.BitmapScalingMode="HighQuality"/>
              <TextBlock x:Name="AppName" FontSize="12" Foreground="#B8FFFFFF" MaxWidth="230" TextTrimming="CharacterEllipsis"/>
            </StackPanel>
            <TextBlock x:Name="Title" FontSize="20" FontWeight="Bold" TextTrimming="CharacterEllipsis"/>
            <TextBlock x:Name="Body" FontSize="13" Foreground="#F0FFFFFF" TextWrapping="Wrap" MaxHeight="36" TextTrimming="CharacterEllipsis"/>
            <StackPanel x:Name="Stats" Orientation="Horizontal" Margin="0,6,0,0"/>
          </StackPanel>
        </Grid>
        <Rectangle x:Name="Bar" Height="3" VerticalAlignment="Bottom" RenderTransformOrigin="0,0.5">
          <Rectangle.RenderTransform><ScaleTransform x:Name="BarScale"/></Rectangle.RenderTransform>
        </Rectangle>
      </Grid>
    </Grid>
    <Canvas x:Name="Confetti" IsHitTestVisible="False"/>
  </Grid>
</Window>
'@
  $win = [Windows.Markup.XamlReader]::Load((New-Object Xml.XmlNodeReader $xaml))
  $ui = @{}
  foreach ($node in $xaml.SelectNodes('//*[@*[local-name()="Name"]]')) {
    $name = $node.GetAttribute('Name', 'http://schemas.microsoft.com/winfx/2006/xaml')
    $ui[$name] = $win.FindName($name)
  }

  function Get-Color([string]$hex) { [Windows.Media.ColorConverter]::ConvertFromString($hex) }
  function Get-Alpha($color, [byte]$alpha) { [Windows.Media.Color]::FromArgb($alpha, $color.R, $color.G, $color.B) }
  # Mixed with white, so that text in a dark accent stays readable on the dark card.
  function Get-Light($color) {
    [Windows.Media.Color]::FromRgb([byte](($color.R + 255) / 2), [byte](($color.G + 255) / 2), [byte](($color.B + 255) / 2))
  }
  function New-Gradient($colors) {
    $brush = New-Object Windows.Media.LinearGradientBrush
    $brush.StartPoint = '0,0'; $brush.EndPoint = '1,1'
    $last = [Math]::Max(1, $colors.Count - 1)
    for ($n = 0; $n -lt $colors.Count; $n++) { $brush.GradientStops.Add((New-Object Windows.Media.GradientStop $colors[$n], ($n / $last))) }
    $brush
  }
  function New-Aura($color, [byte]$alpha, [string]$center) {
    $brush = New-Object Windows.Media.RadialGradientBrush (Get-Alpha $color $alpha), (Get-Alpha $color 0)
    $brush.Center = $center; $brush.GradientOrigin = $center
    $brush
  }
  function New-Image([string]$path) {
    if (-not $path -or -not (Test-Path -LiteralPath $path)) { return $null }
    $bitmap = New-Object Windows.Media.Imaging.BitmapImage
    $bitmap.BeginInit()
    $bitmap.CacheOption = 'OnLoad'
    $bitmap.UriSource = New-Object Uri ($path.Replace('/', '\'))
    $bitmap.EndInit()
    $bitmap
  }
  function New-Move([double]$from, [double]$to, [int]$ms, $ease) {
    $move = New-Object Windows.Media.Animation.DoubleAnimation $from, $to, ([Windows.Duration][TimeSpan]::FromMilliseconds($ms))
    if ($ease) { $move.EasingFunction = $ease }
    $move
  }
  function New-Loop([double]$from, [double]$to, [int]$ms, [bool]$swing) {
    $loop = New-Move $from $to $ms $(if ($swing) { New-Object Windows.Media.Animation.SineEase } else { $null })
    if ($swing) { $loop.EasingFunction.EasingMode = 'EaseInOut' }
    $loop.AutoReverse = $swing
    $loop.RepeatBehavior = [Windows.Media.Animation.RepeatBehavior]::Forever
    $loop
  }

  $scaleX = [Windows.Media.ScaleTransform]::ScaleXProperty
  $scaleY = [Windows.Media.ScaleTransform]::ScaleYProperty
  $moveX = [Windows.Media.TranslateTransform]::XProperty
  $moveY = [Windows.Media.TranslateTransform]::YProperty
  $angle = [Windows.Media.RotateTransform]::AngleProperty
  $opacity = [Windows.UIElement]::OpacityProperty

  $accent = @($data.accent | ForEach-Object { Get-Color $_ })
  $rim = @($data.rim | ForEach-Object { Get-Color $_ })
  $light = @($accent | ForEach-Object { Get-Light $_ })

  $rimBrush = New-Gradient $rim
  $rimTurn = New-Object Windows.Media.RotateTransform 0, 0.5, 0.5
  $rimBrush.RelativeTransform = $rimTurn
  $ui.Rim.Background = $rimBrush
  $ui.Glow.Background = New-Gradient $accent
  $aura = New-Object Windows.Media.DrawingBrush
  $layers = New-Object Windows.Media.DrawingGroup
  $square = New-Object Windows.Media.RectangleGeometry ([Windows.Rect]'0,0,1,1')
  $layers.Children.Add((New-Object Windows.Media.GeometryDrawing (New-Aura $accent[0] 120 '0,0.3'), $null, $square))
  $layers.Children.Add((New-Object Windows.Media.GeometryDrawing (New-Aura $accent[1] 100 '1,1'), $null, $square))
  $aura.Drawing = $layers
  $ui.Aura.Background = $aura
  $ui.Halo.Fill = New-Aura $light[0] 150 '0.5,0.5'
  $ui.Bar.Fill = New-Gradient $rim

  $titleBrush = New-Gradient @([Windows.Media.Colors]::White, $light[0], $light[1], [Windows.Media.Colors]::White)
  $titleBrush.EndPoint = '1,0'
  $titleBrush.SpreadMethod = 'Repeat'
  $titleMove = New-Object Windows.Media.TranslateTransform
  $titleBrush.RelativeTransform = $titleMove
  $ui.Title.Foreground = $titleBrush

  $ui.AppName.Text = $data.name
  $ui.Title.Text = $data.title
  $ui.Body.Text = $data.text
  $ui.Icon.Source = New-Image $data.icon
  $ui.Hero.Source = New-Image $data.hero
  foreach ($stat in $data.stats) {
    $label = New-Object Windows.Controls.TextBlock
    $label.Text = $stat; $label.FontSize = 11; $label.FontWeight = 'SemiBold'
    $label.Foreground = New-Object Windows.Media.SolidColorBrush $light[1]
    $pill = New-Object Windows.Controls.Border
    $pill.CornerRadius = 8; $pill.Padding = '8,1,8,2'; $pill.Margin = '0,0,6,0'
    $pill.Background = New-Object Windows.Media.SolidColorBrush (Get-Alpha $accent[1] 60)
    $pill.Child = $label
    $null = $ui.Stats.Children.Add($pill)
  }

  # On the screen of the window in use. Pixels of this process / $zoom = WPF units.
  $zoom = [Windows.Forms.Screen]::PrimaryScreen.Bounds.Width / [Windows.SystemParameters]::PrimaryScreenWidth
  $area = [Windows.Forms.Screen]::FromHandle([ThemeHudDesktop]::GetForegroundWindow()).WorkingArea
  $win.Left = $area.Right / $zoom - $win.Width

  # Each card finds the same lift, so the stack stays together above a pop-up.
  $box = New-Object ThemeHudDesktop+Box
  $box.Left = $area.Left; $box.Top = $area.Top; $box.Right = $area.Right; $box.Bottom = $area.Bottom
  $find = [ThemeHudDesktop]::Finder('ThemeHudCard', $box, $zoom, 156 + $row * 144)
  $lift = $find.Invoke()
  $top = $area.Bottom / $zoom - $win.Height - $row * 144
  $win.Top = $top - $lift

  # Two party poppers at the lower corners of the card. Each piece flies up, then falls.
  function Add-Confetti {
    $random = New-Object Random
    $images = @($data.confetti | ForEach-Object { New-Image $_ } | Where-Object { $_ })
    $up = New-Object Windows.Media.Animation.CubicEase
    $down = New-Object Windows.Media.Animation.QuadraticEase
    $down.EasingMode = 'EaseIn'
    $brushes = @($rim | ForEach-Object { $brush = New-Object Windows.Media.SolidColorBrush $_; $brush.Freeze(); $brush })
    foreach ($n in 1..56) {
      if ($images.Count -gt 0 -and $n % 4 -eq 0) {
        $piece = New-Object Windows.Controls.Image
        $piece.Source = $images[$random.Next($images.Count)]
        $piece.Width = $piece.Height = $random.Next(16, 27)
        $piece.CacheMode = New-Object Windows.Media.BitmapCache
      } else {
        $piece = if ($n % 3 -eq 0) { New-Object Windows.Shapes.Ellipse } else { New-Object Windows.Shapes.Rectangle }
        $piece.Width = $random.Next(5, 9); $piece.Height = $random.Next(6, 13)
        $piece.Fill = $brushes[$random.Next($brushes.Count)]
      }
      $isLeft = $n % 2 -eq 0
      $x = if ($isLeft) { 50 } else { 432 }
      $y = 336
      $drift = $random.Next(10, 250) * $(if ($isLeft) { 1 } else { -1 })
      $peak = $y - $random.Next(120, 325)
      $life = $random.Next(1700, 3000)
      $move = New-Object Windows.Media.TranslateTransform $x, $y
      $turn = New-Object Windows.Media.RotateTransform
      $group = New-Object Windows.Media.TransformGroup
      $group.Children.Add($turn); $group.Children.Add($move)
      $piece.RenderTransformOrigin = '0.5,0.5'
      $piece.RenderTransform = $group
      $null = $ui.Confetti.Children.Add($piece)

      $path = New-Object Windows.Media.Animation.DoubleAnimationUsingKeyFrames
      $path.Duration = [TimeSpan]::FromMilliseconds($life)
      $null = $path.KeyFrames.Add((New-Object Windows.Media.Animation.EasingDoubleKeyFrame $peak, ([Windows.Media.Animation.KeyTime][TimeSpan]::FromMilliseconds($life * 0.35)), $up))
      $null = $path.KeyFrames.Add((New-Object Windows.Media.Animation.EasingDoubleKeyFrame 390, ([Windows.Media.Animation.KeyTime][TimeSpan]::FromMilliseconds($life)), $down))
      $party.Add($move, $moveY, $path)
      $party.Add($move, $moveX, (New-Move $x ($x + $drift) $life $up))
      $party.Add($turn, $angle, (New-Move 0 $random.Next(-720, 721) $life $null))
      $fade = New-Move 1 0 500 $null
      $fade.BeginTime = [TimeSpan]::FromMilliseconds($life - 500)
      $party.Add($piece, $opacity, $fade)
    }
  }

  function Add-Effects {
    $spring = New-Object Windows.Media.Animation.ElasticEase
    $spring.Oscillations = 2; $spring.Springiness = 5
    $back = New-Object Windows.Media.Animation.BackEase
    $back.Amplitude = 0.5
    $entrance.Add($ui.CardMove, $moveX, (New-Move 440 0 650 $back))
    foreach ($side in $scaleX, $scaleY) {
      $entrance.Add($ui.HeroScale, $side, (New-Move 0 1 1300 $spring))
      $loops.Add($ui.HaloScale, $side, (New-Loop 0.8 1.2 900 $true))
    }
    $loops.Add($ui.HeroTurn, $angle, (New-Loop -9 9 700 $true))
    $loops.Add($ui.HeroMove, $moveY, (New-Loop 3 -5 900 $true))
    # These three redraw a large part of the card at each frame.
    $heavy.Add($ui.Glow, $opacity, (New-Loop 0.35 0.9 900 $true))
    $heavy.Add($rimTurn, $angle, (New-Loop 0 360 2600 $false))
    $loops.Add($titleMove, $moveX, (New-Loop 0 1 2400 $false))
    $heavy.Add($ui.ShineMove, $moveX, (New-Loop -160 640 2400 $false))
    Add-Confetti
  }

  # Opened before the card moves, so that only the call to play it is left for then.
  # "windows" is the sound that the person chose for notifications in Windows, if any.
  function Open-Sound {
    $sound = $data.sound
    if ($sound -eq 'windows') {
      $sound = (Get-Item 'HKCU:\AppEvents\Schemes\Apps\.Default\Notification.Default\.Current').GetValue('')
    }
    if (-not $sound -or -not (Test-Path -LiteralPath $sound)) { return }
    if ($sound -like '*.mp3') {
      $script:player = New-Object Windows.Media.MediaPlayer
      $script:player.Open([Uri](Resolve-Path -LiteralPath $sound).ProviderPath)
      return
    }
    $script:player = New-Object Media.SoundPlayer $sound
    $script:player.Load()
  }

  $script:leaving = $false
  function Close-Card {
    if ($script:leaving) { return }
    $script:leaving = $true
    $away = New-Object Windows.Media.Animation.CubicEase
    $away.EasingMode = 'EaseIn'
    $fade = New-Move 1 0 350 $null
    $fade.add_Completed({ $win.Close() })
    $ui.CardMove.BeginAnimation($moveX, (New-Move 0 440 350 $away))
    $win.BeginAnimation($opacity, $fade)
  }

  $timer = New-Object Windows.Threading.DispatcherTimer
  $timer.Interval = [TimeSpan]::FromMilliseconds($data.showMs)
  $timer.add_Tick({ $timer.Stop(); Close-Card })
  $ui.Card.add_MouseLeftButtonUp({ Close-Card })
  # Everything is built before the window opens. The first frames, which load the fonts and
  # the images, are drawn almost transparent; then the card enters with no dropped frame.
  $loops = New-Object ThemeHudMotion
  $entrance = New-Object ThemeHudMotion
  $party = New-Object ThemeHudMotion
  $heavy = New-Object ThemeHudMotion
  $pace = New-Object ThemeHudPace $heavy, $ui.Confetti
  $entrance.Add($ui.BarScale, $scaleX, (New-Move 1 0 $data.showMs $null))
  # Windows setting "Animation effects" off: the same card, with no motion.
  if ([Windows.SystemParameters]::ClientAreaAnimation) { Add-Effects }
  $script:player = $null
  try { Open-Sound } catch { $script:player = $null }
  # No graphics card, or a remote desktop: the processor draws each frame.
  if (([Windows.Media.RenderCapability]::Tier -shr 16) -lt 2 -or [Windows.SystemParameters]::IsRemoteSession) { $pace.Calm() }
  $win.Opacity = 0.01
  $warmUp = New-Object Windows.Threading.DispatcherTimer
  $warmUp.Interval = [TimeSpan]::FromMilliseconds(300)
  $warmUp.add_Tick({
    $warmUp.Stop()
    $entrance.Start()
    if (-not $pace.IsCalm) { $party.Start(); $pace.Start() }
    $win.Opacity = 1
    if ($script:player) { $script:player.Play() }
    $timer.Start()
    $script:follow = [ThemeHudDesktop]::Follow($win, $find, $top, $lift, 500)
  })
  [Diagnostics.Process]::GetCurrentProcess().PriorityClass = 'AboveNormal'
  $win.add_ContentRendered({
    $script:shown = $true
    $loops.Start()
    if (-not $pace.IsCalm) { $heavy.Start() }
    $warmUp.Start()
  })
  $null = $win.ShowDialog()
} catch {
  if (-not $script:shown) { exit 1 }
} finally {
  if ($script:follow) { $script:follow.Dispose() }
  if ($slot) { $slot.ReleaseMutex(); $slot.Dispose() }
}
exit 0

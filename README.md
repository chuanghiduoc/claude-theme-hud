<div align="center">

# 🔥 theme-hud

**Claude Code chạy xong thì bắn pháo giấy. Đang nghĩ thì "Cúng gà cho server".**

Thẻ thông báo động · khung ô nhập và cảnh pixel sống theo context · status line cầu vồng · 500 chủ đề · 8.600+ câu viết tay

[![License: MIT](https://img.shields.io/badge/license-MIT-9d4edd)](LICENSE)
![Claude Code mod](https://img.shields.io/badge/Claude_Code-mod-ff9f1c)
![Windows 11](https://img.shields.io/badge/Windows_11-đã_thử-4cc9f0)

<img src="assets/card.webp" width="560" alt="Thẻ thông báo: tên lửa lắc lư, viền cầu vồng xoay, pháo giấy bắn từ hai góc">

[Cài đặt](#cài-đặt) · [Thẻ thông báo](#-thẻ-thông-báo) · [Status line](#-status-line) · [Khung](#-khung-ô-nhập) · [Cảnh pixel](#-cảnh-pixel) · [Chủ đề](#-500-chủ-đề) · [Lệnh](#lệnh) · [English](#english)

</div>

## Cài đặt

Trong Claude Code (terminal), dán dòng này:

```
/plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

Bấm `y` để thêm marketplace, rồi Enter để chọn phạm vi user. Xong là chạy luôn, không phải sửa `settings.json`.

Hoặc cài từ shell, rồi mở lại Claude Code:

```
claude plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

Đã thử trên Claude Code 2.1.358, Windows 11, Git Bash. Chưa thử trên macOS và Linux.

## 🎉 Thẻ thông báo

Lượt nào chạy từ 30 giây trở lên, lúc xong sẽ có một thẻ trượt ra góc màn hình, mang màu và emoji của chủ đề đang hiện.

<div align="center">
<img src="assets/cards.webp" width="820" alt="Bốn thẻ theo chủ đề Vũ trụ, Bóng đá, Đại dương và Valentine">
</div>

- **Viền xoay, quầng sáng, pháo giấy** lẫn emoji của chủ đề, kèm thời gian và tok/s của lượt.
- **Hiện đúng màn hình đang dùng.** Nhiều phiên xong cùng lúc thì các thẻ xếp chồng, tối đa 4 thẻ.
- **Biết né:** popup của ứng dụng khác hiện ra ở góc đó thì thẻ tự trượt lên trên.
- **Biết im:** khi bật Không làm phiền, thẻ nhường chỗ cho thông báo Windows thường.
- **Không bỏ lỡ:** mỗi thông báo nằm trong trung tâm thông báo 12 giờ.
- Bấm vào thẻ để đóng. Tên, tiêu đề, icon đều đổi được.

Xem thử ngay: `/theme-hud notify test`. Thích kiểu cũ thì `/theme-hud notify style windows`.

## 🌈 Status line

<img src="assets/statusline.png" alt="Status line một hàng ở ba chủ đề, có context, hạn mức và prompt cache">

Màu chạy dọc theo hàng, số % chuyển đỏ từ 80%. Muốn thành phần nào nằm đâu thì xếp, không thích thì ẩn:

<img src="assets/layouts.png" alt="Ba bố cục status line và lệnh tạo ra chúng">


Mặc định là **một hàng** gọn, chỉ có số. Muốn hai hàng có thanh và nhãn thì `/theme-hud layout two`. Terminal hẹp thì thanh ngắn lại, bỏ nhãn, bỏ thanh, cuối cùng mới xuống hàng, nên không số nào bị cắt.

| Thành phần | Hiện gì |
|---|---|
| `model` `effort` `folder` `branch` | Model, mức effort, thư mục, git branch |
| `cost` `time` | Chi phí ước tính, thời gian phiên |
| `speed` | Tốc độ tok/s. Có dấu `~` là ước lượng lúc model đang viết; không có dấu là số đo của lần trả lời gần nhất, tính từ lúc gửi yêu cầu tới lúc nhận xong |
| `context` | Phần context đã dùng |
| `session` `week` | Hạn mức 5 giờ và 7 ngày. Tài khoản không có hạn mức nào thì phần đó không hiện |
| `cache` | `♨ 97% · 58m`: 97% đầu vào của lần trả lời gần nhất đọc từ cache, và cache còn sống 58 phút. Số % xanh từ 70%, vàng từ 40%, dưới nữa là đỏ; thời gian chuyển vàng khi còn dưới 5 phút. `♨ nguội`: đã hết hạn, lượt sau phải ghi lại. `♨ --`: chưa có số liệu |

## 🚀 Khung ô nhập

Hai đường neon chạy màu ôm trên và dưới ô nhập. Tên chủ đề và cache nằm luôn trên đường trên.

<img src="assets/frames.png" alt="Khung neon, khung glow có nền chuyển màu, khung stage có icon chạy, và khung trip">

**Ẩn hai đường kẻ xám có sẵn của Claude Code:** gõ `/theme` rồi chọn **theme-hud neon**. Mod không tự đổi theme của bạn. Theme này hợp với terminal nền tối, đẹp nhất trên nền Dracula (`#282a36`).

| Lệnh | Khung |
|---|---|
| `/theme-hud frame neon` | Hai đường neon (mặc định) |
| `/theme-hud frame glow` | Thêm nền chuyển màu trong ô nhập |
| `/theme-hud frame stage` | Icon của chủ đề chạy trên đường neon khi Claude đang làm |
| `/theme-hud frame trip` | Một đường: nhân vật tiến dần tới đích theo % context |
| `/theme-hud frame wave` · `tags` | Một đường: sóng, hoặc nhãn và thanh đo |
| `/theme-hud frame off` | Tắt |

Khung thêm một hàng trống phía trên cho thoáng; ba kiểu neon thêm một hàng nữa cho đường dưới. Khung cần giao diện fullscreen (`/tui fullscreen`) và terminal rộng từ 50 cột.

## 🎮 Cảnh pixel

Một cảnh hoạt hình cho mỗi chủ đề, thay cho khung. Claude viết càng nhanh thì cảnh chạy càng nhanh, gõ phím thì toé tia sáng, xong lượt thì bắn pháo giấy. Mặc định là tắt.

<img src="assets/scenes.png" alt="Cảnh pixel của các chủ đề Noel, Vũ trụ, Đi phượt, Cổ tích, Đại dương và hai dải một hàng">

| Lệnh | Cảnh |
|---|---|
| `/theme-hud scene auto` | Cao 4 hàng khi Claude đang làm, lúc rảnh thu về 1 hàng |
| `/theme-hud scene slim` | Luôn 1 hàng |
| `/theme-hud scene big` | Luôn 7 hàng |
| `/theme-hud scene off` | Tắt (mặc định) |

30 chủ đề đầu có cảnh vẽ riêng. Các chủ đề khác mượn phông cảnh gần nhất và đưa icon của mình vào.

## 💬 Spinner

Hơn 8.600 câu tiếng Việt viết tay thay cho "Contemplating…": câu theo chủ đề và câu bựa. Thêm vào đó là câu tự ghép, kiểu "Con mèo của sếp lén deploy lên production lúc ba giờ sáng", hơn 500.000 cách ghép nên gần như không gặp lại. Mỗi lượt một câu, lượt dài thì 10 giây đổi một câu.

Thỉnh thoảng có một câu ẩn ý người lớn, chỉ bóng gió. Sắp chia sẻ màn hình thì tắt bằng `/theme-hud spicy off`. Các chủ đề về trẻ em và trường học không bao giờ có câu loại này. Xong lượt có dòng tổng kết thời gian và tok/s.

![Khi xong một lượt](assets/done.png)

## 🎨 500 chủ đề

Tự xoay, 10 giây một chủ đề. Thích cái nào thì ghim: `/theme-hud tết`. Tìm bằng `/theme-hud find bánh`, xem hết bằng `/theme-hud list`. Đây là 30 chủ đề đầu:

| | | | | |
|---|---|---|---|---|
| 🎅 Noel | 🎃 Halloween | 🧧 Tết | 🥮 Trung thu | 💘 Valentine |
| 🌴 Mùa hè | 🚀 Vũ trụ | 💻 Hacker | 🐱 Mèo | 🍜 Phở |
| ☕ Cà phê | ⚽ Bóng đá | 🐙 Đại dương | 🐮 Nông trại | 🐶 Chó |
| 🎮 Game | 🎸 Âm nhạc | 🚧 Công trường | 🛵 Đi phượt | 🎬 Phim ảnh |
| 🦖 Khủng long | 🦄 Cổ tích | 🦜 Cướp biển | 💪 Phòng gym | 🎓 Trường học |
| 🍺 Nhậu | 💍 Đám cưới | 🌻 Vườn cây | 🔍 Thám tử | 🐯 Rừng xanh |

## Lệnh

| Lệnh | Tác dụng |
|---|---|
| `/theme-hud` | Xem các cài đặt đang dùng |
| `/theme-hud list` | Xem cả 500 chủ đề |
| `/theme-hud find bánh` | Tìm chủ đề theo tên |
| `/theme-hud tết` | Ghim một chủ đề (gõ tên hoặc số) |
| `/theme-hud auto` | Tự xoay, 10 giây một chủ đề |
| `/theme-hud frame neon` | Khung ô nhập: `neon`, `glow`, `stage`, `trip`, `wave`, `tags`, `off` |
| `/theme-hud scene auto` | Cảnh pixel: `auto`, `slim`, `big`, `off` |
| `/theme-hud spicy off` | Tắt câu ẩn ý (`on` để bật lại) |
| `/theme-hud style rainbow` | Màu cầu vồng (mặc định) |
| `/theme-hud style accent` | Màu theo chủ đề |
| `/theme-hud layout` | Xem bố cục status line và tên các thành phần |
| `/theme-hud layout one` | Dồn các thành phần đang hiện lên một hàng |
| `/theme-hud layout two` | Hai hàng, có thanh và nhãn |
| `/theme-hud layout model folder / context cache` | Đặt cả bố cục: `/` là xuống hàng, không ghi là ẩn |
| `/theme-hud layout move cache 1 2` | Đưa `cache` lên hàng 1, vị trí 2 |
| `/theme-hud layout hide cost` | Ẩn một thành phần (`show` để hiện lại) |
| `/theme-hud layout reset` | Bố cục mặc định |
| `/theme-hud notify` | Xem tên, tiêu đề, icon của thông báo Windows |
| `/theme-hud notify name Thợ Gõ Thuê` | Đổi tên hiện trên thông báo (mặc định: Trùm Đốt Token) |
| `/theme-hud notify title Xong nha sếp` | Đổi dòng tiêu đề (mặc định: Claude Code) |
| `/theme-hud notify icon 🚀` | Đổi icon: emoji trong các chủ đề, hoặc đường dẫn như `C:\anh\logo.png` |
| `/theme-hud notify style card` | Thẻ hiệu ứng (mặc định) |
| `/theme-hud notify style windows` | Thông báo Windows thường |
| `/theme-hud notify test` | Bắn thử một thông báo |
| `/theme-hud notify reset` | Về mặc định |

## Cần biết

- Mod này thay chỗ lệnh `statusLine` trong `settings.json` của bạn. Gỡ mod thì status line cũ hiện lại.
- Mod không gọi mạng. Nó ghi vào `~/.claude/theme-hud/`: chủ đề đã ghim, kiểu màu, bố cục, khung, cảnh, câu ẩn ý, dấu đã cài emoji, script, icon và cài đặt thông báo Windows. Trên Git Bash nó còn cài emoji màu, xem dưới đây. Thông báo chạy script đó bằng PowerShell với `-ExecutionPolicy Bypass`.
- Thẻ hiệu ứng là cửa sổ WPF do `scripts/card.ps1` vẽ, cũng chạy bằng PowerShell với `-ExecutionPolicy Bypass`. Thẻ bị lỗi thì mod gửi thông báo Windows thường. Nếu tắt "Animation effects" trong Windows thì thẻ đứng yên.
- Để thông báo có tên và icon riêng, mod ghi khoá registry `HKCU\Software\Classes\AppUserModelId\ThemeHud.Notify`, không cần quyền admin. Gỡ mod xong muốn xoá thì chạy trong PowerShell: `Remove-Item HKCU:\Software\Classes\AppUserModelId\ThemeHud.Notify`.
- **Git Bash (mintty):** terminal này vẽ emoji đơn sắc nếu thiếu bộ ảnh emoji, nên lần chạy đầu mod tự cài. Nó chép ảnh vào `~/.config/mintty/emojis/noto/`, sao lưu file cấu hình mintty (thêm đuôi `.bak-theme-hud`) rồi thêm dòng `Emojis=noto`. Mở cửa sổ mới để thấy màu. Mod không làm gì nếu bạn đã có dòng `Emojis=`, và không thêm lại nếu bạn xoá nó. Mod chỉ mang theo ảnh của các icon trong chủ đề; muốn đủ mọi emoji thì chép thêm từ [`2D/png/128` của noto-emoji](https://github.com/googlefonts/noto-emoji/tree/main/2D/png/128).

## Khung chat bị cuộn mất khi câu trả lời dài?

Đây là cài đặt của Claude Code trên từng máy, mod không bật giúp được. Gõ một lần:

```
/tui fullscreen
```

Claude Code khởi động lại, giữ nguyên cuộc trò chuyện, rồi ghim khung chat và status line ở đáy. Xem lại đoạn cũ bằng con lăn chuột hoặc `PgUp`/`PgDn`. Muốn về kiểu cũ thì gõ `/tui default`.

Nếu vẫn bị cuộn khi chạy qua SSH vào Windows hoặc `tmux -CC` của iTerm2, đặt biến môi trường `CLAUDE_CODE_NO_FLICKER=1` rồi mở lại Claude Code.

## Cập nhật và gỡ

```
claude plugin update theme-hud@claude-theme-hud
claude plugin uninstall theme-hud@claude-theme-hud
```

## Góp câu

Mở `hooks/verbs.ts`, thêm mỗi dòng một câu rồi gửi pull request. Câu bựa để trong `JOKES`. Chủ đề mới là một dòng trong `hooks/catalog.ts`. Câu không được trùng, không chứa dấu backtick, `\` hoặc `$`, và nên dưới 35 ký tự.

Chạy test: `claude plugin test .`

## English

A Claude Code mod for Windows and the terminal:

- **An animated card** when a turn of 30 seconds or more ends: a turning rainbow rim, emoji confetti, the turn's time and tok/s. It opens on the screen in use, moves above other pop-ups, and gives way to a standard Windows notification in Do Not Disturb.
- **A rainbow status line** with parts that you can move or hide: `/theme-hud layout model cache / context week`.
- **A frame for the prompt box** in six styles: moving neon lines, or the context as a trip, and optional **pixel scenes**: `/theme-hud frame wave`, `/theme-hud scene auto`. The frame needs the fullscreen interface. To hide Claude Code's own gray lines, type `/theme` and select **theme-hud neon**.
- **More than 8,600 hand-written Vietnamese spinner phrases**, plus mixed ones, in 500 emoji themes. Some have a mild double meaning: `/theme-hud spicy off` stops them.

On Git Bash (mintty) it sets up color emoji on the first run: it copies images to `~/.config/mintty/emojis/noto/`, backs up the mintty config and adds `Emojis=noto`. To install the mod, type this line in Claude Code:

```
/plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

## Giấy phép

[MIT](LICENSE). Ảnh emoji trong `assets/emojis/noto/` là của [Noto Emoji](https://github.com/googlefonts/noto-emoji) (Google), theo giấy phép kèm tại [assets/emojis/LICENSE](assets/emojis/LICENSE).

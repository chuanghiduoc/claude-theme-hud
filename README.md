<div align="center">

# 🔥 theme-hud

**Claude Code chạy xong thì bắn pháo giấy. Đang nghĩ thì "Cúng gà cho server".**

Thẻ thông báo động · status line cầu vồng tự sắp xếp · 4.300+ câu spinner tiếng Việt · 30 chủ đề emoji

[![License: MIT](https://img.shields.io/badge/license-MIT-9d4edd)](LICENSE)
![Claude Code mod](https://img.shields.io/badge/Claude_Code-mod-ff9f1c)
![Windows 11](https://img.shields.io/badge/Windows_11-đã_thử-4cc9f0)

<img src="assets/card.webp" width="560" alt="Thẻ thông báo: tên lửa lắc lư, viền cầu vồng xoay, pháo giấy bắn từ hai góc">

[Cài đặt](#cài-đặt) · [Thẻ thông báo](#-thẻ-thông-báo) · [Status line](#-status-line) · [Chủ đề](#-30-chủ-đề) · [Lệnh](#lệnh) · [English](#english)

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

<img src="assets/statusline.png" alt="Spinner và status line hai hàng với context, hạn mức và prompt cache">

Màu chạy dọc theo hàng, số % chuyển đỏ từ 80%. Muốn thành phần nào nằm đâu thì xếp, không thích thì ẩn:

<img src="assets/layouts.png" alt="Ba bố cục status line và lệnh tạo ra chúng">


Muốn tất cả trên **một hàng** thì `/theme-hud layout one`. Terminal hẹp thì hàng tự thu gọn: thanh ngắn lại, bỏ nhãn, bỏ thanh, cuối cùng mới xuống hàng, nên không số nào bị cắt.

| Thành phần | Hiện gì |
|---|---|
| `model` `effort` `folder` `branch` | Model, mức effort, thư mục, git branch |
| `cost` `time` | Chi phí ước tính, thời gian phiên |
| `speed` | Tốc độ tok/s. Có dấu `~` là ước lượng lúc model đang viết; không có dấu là số đo của lần trả lời gần nhất, tính từ lúc gửi yêu cầu tới lúc nhận xong |
| `context` | Phần context đã dùng |
| `session` `week` | Hạn mức 5 giờ và 7 ngày. Tài khoản không có hạn mức nào thì phần đó không hiện |
| `cache` | `♨ 97% · 58m`: 97% đầu vào của lần trả lời gần nhất đọc từ cache, và cache còn sống 58 phút. Số % xanh từ 70%, vàng từ 40%, dưới nữa là đỏ; thời gian chuyển vàng khi còn dưới 5 phút. `♨ nguội`: đã hết hạn, lượt sau phải ghi lại. `♨ --`: chưa có số liệu |

## 💬 Spinner

Hơn 4.300 câu tiếng Việt thay cho "Contemplating…", một nửa theo chủ đề, một nửa là câu bựa. Mỗi lượt một câu, lượt dài thì 10 giây đổi một câu. Xong lượt có dòng tổng kết thời gian và tok/s.

![Khi xong một lượt](assets/done.png)

## 🎨 30 chủ đề

Tự xoay, 10 giây một chủ đề. Thích cái nào thì ghim: `/theme-hud tết`.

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
| `/theme-hud` | Xem danh sách chủ đề |
| `/theme-hud tết` | Ghim một chủ đề (gõ tên hoặc số) |
| `/theme-hud auto` | Tự xoay, 10 giây một chủ đề |
| `/theme-hud style rainbow` | Màu cầu vồng (mặc định) |
| `/theme-hud style accent` | Màu theo chủ đề |
| `/theme-hud layout` | Xem bố cục status line và tên các thành phần |
| `/theme-hud layout one` | Dồn tất cả lên một hàng |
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
- Mod không gọi mạng. Nó ghi vào `~/.claude/theme-hud/`: chủ đề đã ghim, kiểu màu, bố cục, dấu đã cài emoji, script, icon và cài đặt thông báo Windows. Trên Git Bash nó còn cài emoji màu, xem dưới đây. Thông báo chạy script đó bằng PowerShell với `-ExecutionPolicy Bypass`.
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

Mở `hooks/verbs.ts`, thêm mỗi dòng một câu rồi gửi pull request. Câu bựa để trong `JOKES`. Câu không được trùng, không chứa dấu backtick, `\` hoặc `$`, và nên dưới 35 ký tự.

Chạy test: `claude plugin test .`

## English

A Claude Code mod for Windows and the terminal:

- **An animated card** when a turn of 30 seconds or more ends: a turning rainbow rim, emoji confetti, the turn's time and tok/s. It opens on the screen in use, moves above other pop-ups, and gives way to a standard Windows notification in Do Not Disturb.
- **A rainbow status line** with parts that you can move or hide: `/theme-hud layout model cache / context week`.
- **More than 4,300 Vietnamese spinner phrases** in 30 emoji themes.

On Git Bash (mintty) it sets up color emoji on the first run: it copies images to `~/.config/mintty/emojis/noto/`, backs up the mintty config and adds `Emojis=noto`. To install the mod, type this line in Claude Code:

```
/plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

## Giấy phép

[MIT](LICENSE). Ảnh emoji trong `assets/emojis/noto/` là của [Noto Emoji](https://github.com/googlefonts/noto-emoji) (Google), theo giấy phép kèm tại [assets/emojis/LICENSE](assets/emojis/LICENSE).

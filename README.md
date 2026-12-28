# theme-hud

Claude Code đang nghĩ thì hiện "Cúng gà cho server", "Não đang cập nhật 37%" thay cho "Contemplating…". Kèm status line rainbow và 30 chủ đề emoji tự xoay.

![Spinner và status line](assets/spinner.png)

![Khi xong một lượt](assets/done.png)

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

## Có gì

- **Spinner:** hơn 4.300 câu tiếng Việt, một nửa là câu theo chủ đề, một nửa là câu bựa. Mỗi lượt một câu, lượt dài thì 10 giây đổi một câu.
- **Status line:** model, mức effort, thư mục, git branch, chi phí ước tính, thời gian phiên, tốc độ tok/s, context, hạn mức 5 giờ và 7 ngày, tỉ lệ cache. Số % chuyển đỏ từ 80%. Tốc độ có dấu `~` là ước lượng lúc model đang viết, không có dấu là số đo của lần trả lời gần nhất, tính từ lúc gửi yêu cầu tới lúc nhận xong.
- **Dòng kết thúc lượt:** thời gian và tốc độ tok/s.
- **Thông báo Windows:** khi một lượt từ 30 giây trở lên chạy xong, một thẻ màu theo chủ đề trượt ra góc màn hình: viền xoay, pháo giấy emoji, thời gian và tok/s. Bấm vào thẻ để đóng.

30 chủ đề: Noel, Halloween, Tết, Trung thu, Valentine, Mùa hè, Vũ trụ, Hacker, Mèo, Phở, Cà phê, Bóng đá, Đại dương, Nông trại, Chó, Game, Âm nhạc, Công trường, Đi phượt, Phim ảnh, Khủng long, Cổ tích, Cướp biển, Phòng gym, Trường học, Nhậu, Đám cưới, Vườn cây, Thám tử, Rừng xanh.

## Lệnh

| Lệnh | Tác dụng |
|---|---|
| `/theme-hud` | Xem danh sách chủ đề |
| `/theme-hud tết` | Ghim một chủ đề (gõ tên hoặc số) |
| `/theme-hud auto` | Tự xoay, 10 giây một chủ đề |
| `/theme-hud style rainbow` | Màu cầu vồng (mặc định) |
| `/theme-hud style accent` | Màu theo chủ đề |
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
- Mod không gọi mạng. Nó ghi vào `~/.claude/theme-hud/`: chủ đề đã ghim, kiểu màu, dấu đã cài emoji, script, icon và cài đặt thông báo Windows. Trên Git Bash nó còn cài emoji màu, xem dưới đây. Thông báo chạy script đó bằng PowerShell với `-ExecutionPolicy Bypass`.
- Thẻ hiệu ứng là cửa sổ WPF do `scripts/card.ps1` vẽ, cũng chạy bằng PowerShell với `-ExecutionPolicy Bypass`. Khi bật Không làm phiền hoặc thẻ bị lỗi, mod gửi thông báo Windows thường. Nếu tắt "Animation effects" trong Windows thì thẻ đứng yên. Thẻ không lưu lại trong trung tâm thông báo.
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

A Claude Code mod with a rainbow status line and more than 4,300 Vietnamese spinner phrases in 30 emoji themes. On Git Bash (mintty) it sets up color emoji on the first run: it copies images to `~/.config/mintty/emojis/noto/`, backs up the mintty config and adds `Emojis=noto`. To install it, type this line in Claude Code:

```
/plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

## Giấy phép

[MIT](LICENSE). Ảnh emoji trong `assets/emojis/noto/` là của [Noto Emoji](https://github.com/googlefonts/noto-emoji) (Google), theo giấy phép kèm tại [assets/emojis/LICENSE](assets/emojis/LICENSE).

# theme-hud

Claude Code đang nghĩ thì hiện "Cúng gà cho server", "Não đang cập nhật 37%" thay cho "Contemplating…". Kèm status line rainbow và 12 chủ đề emoji tự xoay.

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

- **Spinner:** hơn 1.300 câu tiếng Việt, một nửa là câu theo chủ đề, một nửa là câu bựa. Mỗi lượt một câu, lượt dài thì 10 giây đổi một câu.
- **Status line:** model, mức effort, thư mục, git branch, chi phí ước tính, thời gian phiên, tốc độ tok/s, context, hạn mức 5 giờ và 7 ngày, tỉ lệ cache. Số % chuyển đỏ từ 80%. Tốc độ có dấu `~` là ước lượng lúc model đang viết, không có dấu là số đo thật của lần trả lời gần nhất.
- **Dòng kết thúc lượt:** thời gian và tốc độ tok/s.
- **Thông báo Windows:** khi một lượt từ 30 giây trở lên chạy xong.

12 chủ đề: Noel, Halloween, Tết, Trung thu, Valentine, Mùa hè, Vũ trụ, Hacker, Mèo, Phở, Cà phê, Bóng đá.

## Lệnh

| Lệnh | Tác dụng |
|---|---|
| `/theme-hud` | Xem danh sách chủ đề |
| `/theme-hud tết` | Ghim một chủ đề (gõ tên hoặc số) |
| `/theme-hud auto` | Tự xoay, 10 giây một chủ đề |
| `/theme-hud style rainbow` | Màu cầu vồng (mặc định) |
| `/theme-hud style accent` | Màu theo chủ đề |

## Cần biết

- Mod này thay chỗ lệnh `statusLine` trong `settings.json` của bạn. Gỡ mod thì status line cũ hiện lại.
- Mod không gọi mạng. Nó chỉ ghi vào `~/.claude/theme-hud/`: chủ đề đã ghim, kiểu màu và script thông báo Windows. Thông báo chạy script đó bằng PowerShell với `-ExecutionPolicy Bypass`.
- Git Bash (mintty) vẽ emoji đơn sắc nếu thiếu bộ ảnh emoji. Muốn có màu, chép các file PNG trong [`2D/png/128` của noto-emoji](https://github.com/googlefonts/noto-emoji/tree/main/2D/png/128) vào `~/.config/mintty/emojis/noto/`, rồi mở cửa sổ mới.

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

A Claude Code mod with a rainbow status line and more than 1,300 Vietnamese spinner phrases in 12 emoji themes. To install it, type this line in Claude Code:

```
/plugin install theme-hud --marketplace chuanghiduoc/claude-theme-hud
```

## Giấy phép

[MIT](LICENSE)

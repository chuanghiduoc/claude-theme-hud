// The spinner phrases. One phrase per line: add, change or remove lines freely.
// Do not use a backtick, a backslash or a dollar sign in a phrase.

type Phrases = readonly [string, ...string[]]

const phrases = (text: string): Phrases => {
  const [first, ...rest] = text.split('\n').map(line => line.trim()).filter(line => line !== '')
  if (first === undefined) throw new Error('theme-hud: a phrase list is empty')
  return [first, ...rest]
}

/** Jokes that every theme shows, half of the time. */
export const JOKES = phrases(`
Giả vờ đang suy nghĩ
Ngồi bấm móng tay
Hỏi ChatGPT
Đừng nói ai t hỏi ChatGPT
Google cách làm việc này
Bịa cho giống thật
Tự tin sai
Sai nhưng rất tự tin
Gật gù cho có vẻ hiểu
Chưa hiểu nhưng cứ làm
Đọc đề lần ba vẫn không hiểu
Làm màu một tí
Gãi đầu
Gãi chỗ khác
Ngoáy mũi suy tư
Đi vệ sinh, đợi xíu
Quên mang giấy rồi
Rặn ra dòng code
Rặn mãi chưa ra
Ra rồi, nhẹ cả người
Xì hơi rồi đổ cho tester
Đang ị, lát trả lời
Ngủ gật trên GPU
Mơ thấy lương tăng
Tỉnh dậy lương vẫn thế
Đốt token của sếp
Đốt token sưởi ấm
Tiền token này mua được tô phở
Câu giờ tính thêm token
Đếm token như đếm tiền
Khóc trong lòng nhiều chút
Khóc thầm ở góc server
Bán thận mua RAM
Đổi thận lấy card đồ hoạ
Cầm cố xe máy trả tiền cloud
Trốn chủ nợ kỹ thuật
Nợ kỹ thuật đẻ lãi
Xoá database cho nhẹ
Đùa đấy, chưa xoá đâu
Ủa mới bấm gì vậy
Thôi chết
À không sao, hú hồn
Ai viết code này vậy trời
Ờ, code này t viết
Lạy ông code con ở bụi này
Code như mèo mửa
Dọn bãi mèo mửa
Vá áo bằng băng keo
Dán băng keo lên production
Chống sập bằng đũa
Lấy tăm chống server
Cúng gà cho server
Thắp nhang cho CI xanh
Khấn tổ nghề IT
Đốt vàng mã cho RAM
Xem ngày đẹp để deploy
Thầy bảo hôm nay kỵ merge
Gọi thầy về trấn bug
Bug này có vong theo
Nuôi bug lớn rồi thịt
Bug đẻ thêm ba con
Đặt tên cho con bug
Bug chào t bằng tên
Đập con này lòi con kia
Quét rác giấu dưới thảm
Comment out rồi chuồn
Bọc try catch cho êm
Nuốt lỗi như nuốt hận
Ép kiểu như ép duyên
Any là tình yêu đích thực
Tắt test cho nó xanh
Đùa thôi, đừng tắt test
Đổ lỗi cho thực tập sinh
Thực tập sinh nghỉ rồi
Đổ lỗi cho người nghỉ việc
Hỏi người cũ, bị block
Họp để bàn về buổi họp
Họp xong quên họp gì
Báo cáo xong 90 phần trăm
10 phần trăm còn lại mất 3 tháng
Hứa mai xong
Mai của mai của mai
Ước lượng bằng niềm tin
Nhân ba rồi cộng một tuần
Khách bảo sửa nhẹ thôi
Sửa nhẹ mất hai tuần
Đổi màu nút lần thứ chín
Phóng to cái logo
Nhét thêm chữ vào banner
Sếp bảo làm giống Facebook
Ngân sách năm trăm nghìn
Trả công bằng kinh nghiệm
Đợi lương như đợi người yêu
Lương về rồi lương đi
Lương ghé thăm hai tiếng
Ăn mì gói ngày 25
Mì gói thêm trứng cho sang
Đòi tăng lương trong mơ
Viết đơn nghỉ việc
Xé đơn vì hết tiền
Sửa CV cho đẹp
Thành thạo Word Excel
Chịu được áp lực cao
Áp lực cao quá chịu hết nổi
Lưng đau như bà ngoại
Trẻ trâu lưng già
Rụng thêm ba cọng tóc
Tóc đi không từ biệt
Hói vì đam mê
Bụng bia kiến trúc sư
Hít thở sâu kẻo chửi
Chửi thầm trong bụng
Lỡ chửi thành tiếng
Bình tĩnh, còn thở là còn sửa
Vứt não qua cửa sổ
Đi nhặt não về
Lắp não ngược
Não đang cập nhật 37%
Não hết dung lượng
Não 404 không tìm thấy
Chạy bằng cơm
Chạy bằng niềm tin
Trông cậy vào nhân phẩm
Nhân phẩm vừa cạn
Quay xổ số ra đáp án
Hỏi con nhà người ta
Mẹ bảo học bác sĩ
Mẹ hỏi biết sửa máy in không
Đi sửa máy in cho hàng xóm
Cài Win dạo kiếm thêm
Hack Facebook hộ người yêu cũ
Từ chối hack Facebook
Bán trà đá cho đỡ khổ
Về quê nuôi cá trồng rau
Cá cũng có bug
Tính bỏ nghề lần thứ tư
Bấm bừa mà chạy
Chạy rồi đừng đụng vào
Không hiểu sao nó chạy
Không hiểu sao nó không chạy
Nhìn code, code nhìn lại
Thua mỗi cái dấu phẩy
Mất ba tiếng vì dấu phẩy
Ngầu được ba giây
Xoắn não thành quẩy
Làm như không có gì xảy ra
Huýt sáo bỏ đi
Vừa làm vừa run
Cười cho qua chuyện
Tới công chuyện luôn
Ét ô ét
Khum biết gì hết
Ảo thật đấy
Căng như dây đàn
Hết cứu
Còn cứu được, để t
Gánh team còng lưng
Gánh nhầm team bạn
Bắt chước dân chuyên nghiệp
Hơi ngu nhưng lì
Kệ đi, tính sau
Đừng nhìn, t ngại
Nhìn gì, chưa thấy ai làm à
Giục nữa là t ngủ đấy
Từ từ rồi khoai cũng nhừ
Khoai cháy mất rồi
Đi hỏi vợ đã
Vợ bảo không
Chưa có vợ mà hỏi ai
Bug nhỏ như con thỏ
Con thỏ đẻ nhanh lắm
Rút dây server sạc điện thoại
Cắm nhầm ổ, sập cả tầng
Chị lao công rút phích server
Backup nằm trên máy vừa cháy
Backup là gì ăn được không
Gõ rm -rf rồi nín thở
Nín thở xem CI
Tím mặt vì nín thở
Test bằng khách hàng thật
Khách hàng là tester giỏi nhất
Lỗi do người dùng thở sai cách
Đã thử tắt đi bật lại chưa
Tắt luôn khỏi bật lại
Tắt máy, tắt nắng, tắt đèn
Đang tải thêm sự tự tin
Sự tự tin tải lỗi
Copy bài đứa bên cạnh
Đứa bên cạnh cũng chép
Cả lớp cùng sai
Trả lời bừa câu C
Câu nào khó thì chọn C
Giơ tay xin ra ngoài
Trốn học ra quán net
Mẹ tới quán net rồi
Giả chết khi gặp gấu
Gấu cũng giả chết
Bán nhà mua GPU
Ở trong hộp GPU
GPU ấm hơn người yêu
Người yêu cũ đòi review code
Block người yêu cũ khỏi repo
Tán gái bằng regex
Crush hỏi JSON là ai
JSON là anh của Jason
Uống nhầm thuốc tăng động
Ngáo đá nhưng là trà đá
Say trà đá
Đi nhậu với con bug
Bug uống khoẻ hơn t
Dô, một hai ba dô
Không say không deploy
Say rồi đừng deploy
Lỡ deploy lúc say
Tỉnh rượu thấy production cháy
Dập lửa bằng xăng
Nướng khoai trên đống cháy
Mời cả team ăn khoai
Lập đàn cầu mưa cho cloud
Mây trên trời, bill dưới đất
Bill AWS dài hơn sớ
Đọc sớ AWS cho tổ tiên nghe
Tổ tiên không độ nổi
Vái tứ phương
Lấy mu rùa gieo quẻ
Con rùa đòi tăng lương
Thuê khỉ gõ phím
Khỉ gõ sạch hơn t
Khỉ được lên senior
T thành thực tập của khỉ
Đấm nhau với merge conflict
Thua điểm kỹ thuật
Xin trọng tài đá lại
Lật bàn cho nhanh
Dựng bàn lại vì sếp vào
Alt Tab thần tốc
Giả vờ gõ khi sếp đi ngang
Sếp đi rồi, thở thôi
Sếp quay lại kìa
Mở Excel cho giống làm việc
Họp mà quên tắt mic
Cả công ty nghe tiếng ợ
Bật nhầm camera lúc cởi trần
Áo sơ mi trên, quần đùi dưới
Đứng dậy lộ quần đùi
Lạc trôi giữa stack trace
Đu trend rồi té
Té ngửa vì đơn giản quá
Hoá ra chưa lưu file
Ctrl S mười lần cho chắc
Sửa nhầm file cả buổi sáng
Debug nhầm server
SSH nhầm vào máy sếp
Xem trộm wallpaper của sếp
Code chạy bằng nước mắt
Nước mắt vào bàn phím chập điện
Chập mạch não trái
Não phải đi du lịch
Hai bán cầu não ly hôn
Chia tài sản là ba cọng tóc
Bán tóc mua bàn phím cơ
Bàn phím cơ to mồm hơn sếp
Hàng xóm gõ cửa vì tiếng gõ
Gõ cho hàng xóm mất ngủ
Hàng xóm cũng là dev
Hai thằng cùng khóc
Ôm nhau khóc qua ban công
Lau nước mắt rồi code tiếp
Đời là bể khổ, code là phao
Phao xì từ sáng
Bơi chó vào bờ
Con chó bơi giỏi hơn
Đặt tên biến là abc
Đặt tên biến bằng tên crush
Crush bằng undefined
Crush trả về null
Chờ crush với timeout vô hạn
Hết giờ rồi, về thôi
Khoan, còn một lỗi nữa
Một lỗi nữa thôi, thề
Thề lần thứ mười hai
Trời đánh tránh bữa ăn
Xong chưa? Sắp
Sắp là khi nào? Sắp
Hỏi nữa t khóc cho coi
Mở mười tab đọc một tab
Đóng nhầm tab quan trọng
Tab thứ 87 đang phát nhạc
Đi tìm tab phát nhạc
Nhờ AI khác làm hộ
AI kia bảo hỏi t
Hỏi vòng vòng rồi về chỗ cũ
Đọc lướt rồi gật đầu
Gật đầu nhầm chỗ
Nói có mà lòng nói không
Vâng dạ rồi làm khác
Làm khác rồi vẫn sai
Sai có hệ thống
Sai đúng quy trình
Đúng quy trình mà vẫn cháy
Viết quy trình dập cháy
Quy trình cũng cháy
Đi mua bình chữa cháy
Bình chữa cháy hết hạn
Gọi 114 cho server
Tổng đài bảo tắt đi bật lại
Cầu cứu hội đồng quản trị
Hội đồng đi đánh golf
Vẽ sơ đồ cho rối thêm
Sơ đồ giống tô mì
Ăn luôn sơ đồ
Vẽ mũi tên hai chiều cho chắc
Thêm một lớp trừu tượng
Lớp trừu tượng cần trừu tượng
Trừu tượng tới mức quên việc
Đặt tên hàm mất nửa buổi
Hàm tên là xuLyDuLieu2
Có cả xuLyDuLieu2Moi
Đừng mở xuLyDuLieu2MoiNhat
Lỡ mở rồi, đóng lại
Rửa mắt bằng nước muối
Nhỏ mắt rồi đọc tiếp
Đeo kính cho thông minh
Kính không có tròng
Tháo kính nhìn rõ hơn
Đăm chiêu nhìn ra cửa sổ
Cửa sổ là cái tường
Nói chuyện với bức tường
Bức tường có góp ý
Tường nói đúng quá
Cho tường quyền approve
Tường approve nhanh hơn sếp
Đợi sếp approve từ thứ Hai
Sếp approve nhầm PR
Merge lúc sếp ngủ
Sếp ngủ mở mắt
Nhắn sếp rồi thu hồi
Sếp đã đọc trước khi thu hồi
Sếp thả icon ngón cái
Ngón cái nghĩa là gì
Phân tích dấu chấm của sếp
Sếp gõ Ok có dấu chấm
Run vì chữ Ok
Xin nghỉ nửa ngày để run
Đơn xin nghỉ bị trả về
Lý do nghỉ: mệt đời
Đời mệt lại
Hẹn đời ra nói chuyện
Đời không tới
Ăn trưa lúc ba giờ chiều
Ăn sáng gộp ăn tối
Đặt đồ ăn mất nửa tiếng chọn
Chọn xong quán đóng cửa
Shipper gọi, để đó chút
Shipper đợi dưới nhà
Quên áp mã giảm giá
Freeship nhưng món đắt hơn
Săn sale lúc nửa đêm
Mua thứ không cần vì rẻ
Tự hứa tháng này tiết kiệm
Tháng này mới mùng Hai
Ví nhẹ như lông hồng
Tài khoản còn đủ gửi xe
Mượn tiền trả tiền mượn
Bạn mượn tiền mất tích
Đi tìm bạn mượn tiền
Bạn đổi avatar rồi
Lên kế hoạch làm giàu
Làm giàu cần vốn
Bỏ kế hoạch làm giàu
Mua vé số đền ơn t
Trúng số nghỉ liền
Trật một số thôi mà
Trật cả sáu số
Mai mua tiếp
Tập thở theo hướng dẫn
Quên cách thở ra
Uống nước cho khoẻ
Đi vệ sinh vì uống nước
Đứng dậy cho đỡ mỏi lưng
Ngồi lại vì mỏi chân
Nằm mới là chân lý
Nằm xuống là hết đứng dậy
Mua ghế công thái học
Ghế êm quá ngủ quên
Xoay ghế ba vòng
Chóng mặt vì xoay ghế
Xoay ghế ngược lại cho cân
Nghịch bút bi
Bút bi rơi gầm bàn
Chui gầm bàn tìm bút
Cụng đầu vào gầm bàn
Thấy ổ bánh mì năm ngoái
Bánh mì năm ngoái còn giòn
Khoá màn hình đi dạo
Đi dạo tới tủ lạnh
Mở tủ lạnh lần thứ năm
Tủ lạnh vẫn không có gì
Hy vọng tủ lạnh mọc đồ ăn
Đứng nhìn lò vi sóng quay
Bấm dừng trước tiếng bíp
Cứu cả thế giới khỏi tiếng bíp
Bóc mì để suy nghĩ
Úp mì bằng bát của sếp
Rửa bát sếp trước 8 giờ
Mở nhạc tập trung
Tập trung chọn nhạc
Chọn nhạc hết buổi sáng
Hát theo nên quên việc
Hát sai lời nhưng to
Lỗi này quen quen
Gặp lại lỗi cũ như gặp ex
Lỗi cũ có người yêu mới
Chúc mừng lỗi cũ
Lỗi mới xinh hơn lỗi cũ
Xin số điện thoại của lỗi
Lỗi cho số tổng đài
Đuổi bug ra khỏi nhà
Bug gõ cửa xin vào lại
Cho bug ngủ ngoài hiên
Bug đăng ký tạm trú
Bug có sổ hộ khẩu
Bug đòi chia tài sản
Ra toà với bug
Bug thắng kiện
Kháng cáo lên toà code
Thẩm phán là linter
Linter tuyên án 47 lỗi
Xin giảm án còn 46
Thi hành án bằng Prettier
Dàn hàng thẳng tắp
Thẳng hàng nhưng sai logic
Sai mà đẹp cũng được
Đẹp thì không tính lỗi
Lỗi có tính thẩm mỹ
Triển lãm lỗi đương đại
Bán vé xem lỗi
Lỗi cháy vé
Nhìn log như nhìn ma trận
Log dài hơn Kiều
Ngâm log theo thể lục bát
Trăm năm trong cõi server
Chữ code chữ bug khéo là ghét nhau
Bug đâu bug khéo lạ đời
Thơ hay nhưng CI đỏ
CI đỏ như má hồng
CI vàng như lá thu
CI xanh như ví rỗng
Chờ CI đi nấu cơm
Cơm chín CI chưa xong
Rửa bát xong CI đỏ
Bấm rerun cầu may
Rerun lần bảy thì xanh
Không ai được hỏi vì sao
Flaky test là nghiệp
Trả nghiệp từng test một
Kiếp trước chắc xoá prod
Kiếp này đi viết test
Kiếp sau xin làm con mèo
Con mèo cũng phải debug
Khóc bằng tiếng Anh cho sang
Khóc xong xuống dòng
Thụt lề nỗi buồn
Nỗi buồn sai indentation
Format lại cuộc sống
Cuộc sống không có undo
Tìm nút undo ngoài đời
Bấm Ctrl Z với tô phở
Phở vẫn hết
Đặt thêm tô nữa
Nghĩ bằng dạ dày
Dạ dày cho ý kiến hay
Dạ dày kêu to hơn quạt
Quạt laptop chuẩn bị cất cánh
Xin phép cất cánh
Máy nóng rán được trứng
Rán trứng trên laptop
Trứng lòng đào, code lòng vòng
Lòng vòng rồi cũng tới
Tới nơi nhầm địa chỉ
Hỏi đường Google Maps
Google Maps dẫn ra ruộng
Lội ruộng tìm lời giải
Lời giải ở trong ao
Mò cua bắt lời giải
Cua cắp tay
Rút tay ra khỏi repo
Rửa tay gác phím
Gác phím được năm phút
Tái xuất giang hồ
Giang hồ gọi đi họp
Giang hồ hiểm ác, code không cũ
Bái sư học đạo
Sư phụ học trên YouTube
YouTube Ấn Độ cứu rỗi
Cảm ơn chú YouTube Ấn Độ
Tua nhanh gấp đôi
Tua quá đoạn quan trọng
Xem quảng cáo không skip được
Suýt mua hàng vì quảng cáo
Mua thật rồi
Hàng về không như hình
Đời thật không như demo
Demo chạy ngon một lần
Demo lần hai cháy nhà
Quay video demo cho chắc
Video demo cũng lỗi
Đổ tại wifi khách sạn
Wifi yếu nhưng lòng mạnh
Lòng mạnh nhưng tay run
Tay run gõ nhầm sudo
Hai tay đan vào nhau cầu nguyện
Cầu nguyện đa tôn giáo cho chắc
Thần linh trả lời 503
Thần linh đang bảo trì
Để lại lời nhắn cho thần linh
Bật chế độ thiên tài
Thiên tài cần sạc pin
Pin thiên tài chai rồi
Thay pin loại rẻ
Pin rẻ phồng lên
Bật chế độ nguy hiểm
Nguy hiểm vừa vừa thôi
Bật chế độ tiết kiệm não
Tắt đèn cho não đỡ tốn
Não xin làm từ xa
Não đi làm hai ngày một tuần
Não nộp đơn thôi việc
Thương lượng với não
Não đòi cổ phần
Tuyển não mới
Não mới chưa có kinh nghiệm
Đào tạo não mới
Não mới nhảy việc
Còn mỗi tuỷ sống
Tuỷ sống làm việc rất tốt
Suy nghĩ bằng đầu gối
Đầu gối kêu rắc một cái
Tuổi già gõ cửa
Không mở cửa cho tuổi già
Tuổi già có chìa khoá
Nhổ tóc bạc đầu tiên
Tóc bạc đòi mọc lại
Hỏi thăm giá cấy tóc
Giá cấy tóc rụng thêm tóc
Đội mũ cho qua ngày
Soi gương thấy thiên tài
Gương nứt
Xin lỗi cái gương
Tập nói mình ổn
Mình ổn, mình rất ổn
Ổn lần cuối là năm 2019
Gọi về cho mẹ
Mẹ hỏi ăn cơm chưa
Mẹ hỏi bao giờ có dâu
Tắt máy vì hết pin
Pin còn 90 phần trăm
Bố nhắn đúng một chữ Ừ
Bố gửi video 5G có hại
Giải thích cho bố về cloud
Bố hỏi mưa có mất dữ liệu không
Mưa thì cloud ướt
Phơi cloud cho khô
Thu cloud vào kẻo tối
Trời tối, server sáng đèn
Đèn server nháy như bar
Quẩy trong phòng server
Bảo vệ mời ra ngoài
Bảo vệ hỏi wifi
Cho bảo vệ wifi, được vào lại
Tình đồng chí ở phòng bảo vệ
Ăn ké bữa khuya bác bảo vệ
Bác bảo vệ fix hộ bug
Bác bảo vệ từng là CTO
Bác khuyên đừng làm CTO
Ngẫm lời bác bảo vệ
Pha trà mời bác
Trà nguội, bug còn nóng
Thổi cho bug nguội
Bug nguội ăn không ngon
Hâm bug lại cho sếp xem
Sếp bảo thiếu muối
Nêm lại bug cho vừa
Dọn bug lên bàn họp
Cả team chê nhạt
Nấu món khác
Món khác cũng là bug
Nhà hàng chuyên các món bug
Sao Michelin cho bug
Bug lên truyền hình
Bug có fanclub
Xin chữ ký của bug
Bug đi lưu diễn
Tạm biệt bug lên đường
Bug quên đồ quay lại
Bug ở luôn tới Tết
Mừng tuổi cho bug
Bug chê tiền lẻ
Dỗi nhau với bug
Làm hoà vì deadline
Deadline đứng ngoài cửa
Khoá trái cửa
Deadline chui cửa sổ
Trốn dưới gầm bàn
Deadline cũng ở dưới gầm bàn
Chào deadline cho phải phép
Mời deadline ly nước
Deadline uống xong vẫn tới
Xin dời deadline
Dời được mười lăm phút
Mười lăm phút ngồi mừng
Hết mười lăm phút
Làm bằng vận tốc hoảng loạn
Hoảng loạn có kiểm soát
Mất kiểm soát nhẹ
Kiểm soát đi mua thuốc lá
Chạy vòng tròn rồi la
La xong thấy đỡ hơn
La bằng chữ in hoa
Tắt Caps Lock đi bạn ơi
Bình tĩnh như mặt hồ
Mặt hồ có cá sấu
Cá sấu biết code
Cá sấu code Java
Chạy khỏi cá sấu
Leo cây ngồi đợi
Cây nhị phân lung lay
Rớt khỏi cây nhị phân
Rớt trúng node lá
Lá rụng về cội
Cội là null
Null là con đường
Đường vào tim em 404
Tim em trả 403
Xin quyền truy cập trái tim
Đang chờ admin duyệt
Admin là người yêu cũ
Tạo tài khoản khác
Bị khoá vì spam
Giải captcha chứng minh là người
Chọn ô có đèn giao thông
Cái cột có tính không
Captcha bảo t là robot
T là robot thật mà
Buồn vì bị nói đúng
Robot cũng biết buồn
Buồn 70 độ C
Quạt tăng tốc vì buồn
Tra dầu cho tâm hồn
Tâm hồn rò rỉ bộ nhớ
Giải phóng bộ nhớ và cảm xúc
Garbage collector nhặt nhầm t
Xin ra khỏi thùng rác
Thùng rác cũng ấm
Khôi phục từ thùng rác
Thiếu mất hai file
Hai file đó không quan trọng
Hai file đó rất quan trọng
Giả vờ chưa từng có hai file
Viết lại từ trí nhớ
Trí nhớ cá vàng
Cá vàng nhớ được ba giây
Ủa đang làm gì ấy nhỉ
À nhớ rồi
Lại quên rồi
Ghi ra giấy cho nhớ
Mất tờ giấy
Ghi vào tay
Rửa tay mất rồi
Xăm lên tay cho chắc
Xăm sai chính tả
Xoá xăm bằng Ctrl X
Dán lên trán đi họp
Cuộc họp này lẽ ra là email
Email này lẽ ra là im lặng
Im lặng là vàng, vàng lên giá
Bán im lặng mua nhà
Nhà ở ngoại ô của ngoại ô
Đi làm ba tiếng một lượt
Vừa tới đã phải về
Kẹt xe trong đầu
Ý tưởng dắt bộ lên vỉa hè
Công an tuýt còi ý tưởng
Ý tưởng không đội mũ
Nộp phạt cho ý tưởng
Hết tiền nuôi ý tưởng
Ý tưởng tự đi kiếm ăn
Ý tưởng về nhà lúc 2 giờ sáng
Bật dậy ghi ý tưởng
Sáng đọc lại không hiểu
Chữ gì như gà bới
Nhờ dược sĩ đọc hộ
Dược sĩ bán cho hai vỉ thuốc
Uống sau ăn, code trước ngủ
Tác dụng phụ: thích họp
Đi khám bệnh thích họp
Bác sĩ cũng thích họp
Họp với bác sĩ
Biên bản họp 40 trang
Trang nào cũng ghi thống nhất
Thống nhất là họp tiếp
Họp để chốt ngày họp
Chốt rồi mà chưa chốt
Chốt lần cuối số ba
File chốt cuối v9 sửa lại
Sửa lại bản sửa lại
Bản nào là bản mới nhất
Hỏi cả phòng không ai biết
Người biết đã nghỉ việc
Người đó để lại di chúc
Di chúc ghi: chúc may mắn
May mắn không giao hàng tới đây
Tự làm lấy may mắn
May mắn tự chế hơi méo
Đeo tỏi phòng bug
Rắc muối quanh bàn làm việc
Muối dư mang đi luộc trứng
Trứng nổi là trứng hỏng
Code nổi cũng vậy
Thả code vào nước thử
Code chìm, tốt
Mất hút dưới đáy
Lặn xuống vớt code
Gặp nàng tiên cá
Tiên cá dùng Windows
Tiên cá hỏi cài máy in
Lại là máy in
Máy in ngửi thấy sợ hãi
Đừng nhìn vào mắt máy in
Máy in đòi mực xanh in đen
Đàm phán với máy in
Máy in thắng
Chép tay cho nhanh
Chuột rút ngón út
Ngón út xin nghỉ thai sản
Gõ bằng chín ngón
Gõ bằng một ngón như bố
Dùng cùi chỏ gõ Enter
Enter đau lòng
Phím Space kẹt vụn bánh
Dốc bàn phím ra bữa phụ
Đếm vụn bánh ra ba loại
Phân loại theo năm sản xuất
Khảo cổ học bàn phím
Tìm thấy sợi tóc thời trai trẻ
Cất sợi tóc vào két
Két quên mật khẩu
Mật khẩu là tên người yêu cũ
Thử tên từng người
Danh sách ngắn quá
Khoá tài khoản vì thử sai
Trả lời câu hỏi bảo mật
Tên thú cưng đầu tiên là gì
Con gián có tính không
Con gián tên là Tèo
Tèo ơi về ăn cơm
Tèo có cánh
Chạy khỏi Tèo
Đứng trên ghế họp online
Mọi người hỏi sao cao thế
Nói là tăng trưởng cá nhân
Ghi tăng trưởng vào CV
CV dày hơn tiểu thuyết
Thể loại: viễn tưởng
Nhà tuyển dụng khóc vì hay
Hẹn phỏng vấn vòng tám
Vòng tám hỏi cung hoàng đạo
Song Ngư không code Go
Đổi cung cho hợp stack
Mercury nghịch hành đổ tại nó
Sao Thuỷ có làm gì đâu
Xin lỗi sao Thuỷ
Đổ tại phong thuỷ
Quay bàn hướng Đông Nam
Hướng Đông Nam là nhà vệ sinh
Phong thuỷ rất thông thoáng
Đặt con cóc cạnh modem
Cóc ngậm tiền, modem ngậm gói tin
Gói tin đi lạc
Đăng tin tìm gói tin
Hậu tạ bằng băng thông
Gói tin về quê ăn Tết
Chờ TCP bắt tay
Bắt tay ba lần cho lịch sự
UDP không thèm bắt tay
UDP nói xong bỏ đi
Kể chuyện cười UDP
Không biết có ai nghe không
Kể chuyện cười async
Cười trước, kể sau
Promise hứa rồi quên
Đời toàn pending
Reject từ năm lớp tám
Resolve bằng nước mắt
Await cả thanh xuân
Thanh xuân timeout
Retry thanh xuân
Thanh xuân trả 410 Gone
Tuổi trẻ lưu trong cache
Cache hết hạn hôm qua
Ký ức nén bằng gzip
Giải nén ra toàn nợ
Nợ có index rất nhanh
Truy vấn lương full scan
Kết quả: 0 dòng
Join với bảng may mắn
Không có khoá chung
Group by nỗi đau
Order by nước mắt desc
Limit mười nỗi buồn
Transaction chưa commit đã khóc
Deadlock với người yêu
Không ai chịu nhả khoá
Ai nhả trước là thua
Thua cho gia đình yên ấm
Gia đình có mỗi mình ên
Mình ên với cái router
Router nháy đèn đỏ
Dỗ router ngủ
Hát ru cho router
Router ngáy tiếng quạt
Rón rén đi ra
Dẫm trúng LEGO
Hét không thành tiếng
LEGO là bug của sàn nhà
Lát lại sàn nhà
Sàn mới, bug cũ
Chuyển nhà cho nhanh
Nhà mới có gián senior
Tèo ơi có đồng nghiệp
Tổ chức team building với gián
Gián thắng kéo co
Trao cúp cho gián
Ảnh chụp team thiếu mỗi t
T là người bấm máy
Đời là người bấm máy
Bấm máy tính Casio ra 8008
Úp ngược máy tính xem chữ
Lớp trưởng ghi tên vào sổ
Sổ đầu bài của GitHub
Mời phụ huynh lên gặp CI
Phụ huynh xin lỗi cô CI
Về nhà ăn đòn
Đòn đau nhớ viết test
Quên ngay hôm sau
Bằng chứng ngoại phạm: đang ngủ
Camera quay được đang ngủ
Ngủ là một dạng thiền
Thiền là một dạng ngủ
Giác ngộ lúc 3 giờ sáng
Giác ngộ xong đói
Đói thì đọc lại từ đầu
Đọc lại từ đầu càng đói
Order by đói bụng
Cắn móng tay thay cơm
Móng tay hơi nhạt
Chấm móng tay với muối
Thôi gớm quá
Nghiêm túc lại nào
Nghiêm túc được hai giây
Kỷ lục mới: hai giây rưỡi
Gửi kỷ lục lên Guinness
Guinness bảo gửi tiền trước
Suýt bị lừa
Bị lừa rồi
Gọi ngân hàng khoá thẻ
Thẻ không có gì để mất
Kẻ trộm chuyển thêm cho 50k
Kẻ trộm nhắn: cố lên em
Nhân loại vẫn còn hy vọng
Hy vọng version 0.0.1
Hy vọng có breaking changes
Ghim version hy vọng
Hy vọng deprecated rồi
Đọc changelog cuộc đời
Fix lỗi nhỏ, thêm lỗi lớn
Cải thiện hiệu năng thở dài
Thở dài đa luồng
Thở dài có load balancing
Cân bằng tải giữa ăn và ngủ
Ăn thắng tuyệt đối
Scale ngang vòng bụng
Vòng bụng autoscaling
Chưa cấu hình scale down
Mua quần co giãn
Quần co giãn đạt giới hạn
Lỗi OutOfQuan
Thay quần nóng không downtime
Blue green deployment cái quần
Rollback về quần đùi
Quần đùi ổn định nhất
Quần đùi LTS
Hỗ trợ tới năm 2040
Mặc quần đùi đi ăn cưới
Chủ hôn cũng mặc quần đùi
Phong bì ghi TODO
Ăn cỗ trả góp
Lấy phần về cho server
Server chê cỗ nguội
Đút cho server ăn
Há miệng ra nào, aaa
Server ọc ra stack trace
Vỗ lưng cho server
Server ợ một cái, khoẻ hẳn
Ghi vào sổ khám
Bệnh án dày như docs
Docs mỏng như bánh tráng
Cuốn docs chấm mắm nêm
Docs ghi: tự hiểu
Tự hiểu không nổi
Hiểu theo cách riêng
Cách riêng sai bét
Sai bét nhưng chạy
Chạy nhưng không ai dám hỏi
Dán nhãn hàng dễ vỡ
Đi nhẹ quanh đoạn code này
Đánh thức nó là toang
Suỵt, nó đang chạy
Thở khẽ thôi
Lỡ hắt hơi
Nó crash rồi
Đứng hình năm giây
Nhìn nhau không nói
Ai cũng chỉ vào người kia
Ba người chỉ tạo thành tam giác
Tam giác tình bug
Bug yêu log, log yêu t
T yêu giấc ngủ
Giấc ngủ yêu người khác
Mất ngủ vì ghen
Đếm cừu, cừu cũng mất ngủ
Cừu số 7 biết Python
Cừu nhảy qua firewall
Firewall chặn cừu
Cừu dùng VPN
Cừu ở Hà Lan
Vẫy tay chào cừu Hà Lan
Sáng rồi, chưa ngủ
Gà gáy theo cron
Cron chạy sai múi giờ
Gà gáy giờ UTC
Luộc gà vì sai múi giờ
Gà xin sửa timezone
Tha cho gà lần này
Gà đẻ trứng cảm ơn
Trứng trước hay CI trước
Hỏi triết gia cuối ngõ
Triết gia bán bún đậu
Đậu rán vàng như badge pass
Chấm mắm tôm vào vấn đề
Vấn đề dậy mùi
Mở cửa sổ cho bay mùi
Mùi bay sang phòng nhân sự
Nhân sự gửi email toàn công ty
Cả công ty reply all
Bão reply all cấp 12
Neo thuyền tránh bão
Hủy đăng ký cuộc đời này
Link huỷ đăng ký bị hỏng
Đành nhận tiếp newsletter
Newsletter khuyên dậy 5 giờ
Dậy 5 giờ để ngủ tiếp
Thành công là ngủ đủ
Người thành công nào ngủ đủ
Đọc sách self-help tới trang ba
Trang ba bảo tin vào bản thân
Bản thân không đáng tin
Xác minh danh tính bản thân
Bản thân hết hạn CCCD
Xếp hàng làm lại CCCD
Ảnh CCCD như tội phạm
Tội phạm code không comment
Tuyên án: tự đọc lại
Án quá nặng
Xin giảm nhẹ vì thành khẩn
Thành khẩn khai ra ba bug
Ba bug khai thêm chín
Triệt phá đường dây bug
Trùm cuối là dấu bằng
Một dấu bằng hay ba dấu bằng
Ba dấu bằng cho chắc tay
Bốn dấu bằng cho sang
Compiler ngước nhìn khinh bỉ
Nhìn lại bằng nửa con mắt
Đấu mắt với compiler
Chớp mắt trước, thua
Mắt khô vì đấu mắt
Trời sinh ra t để làm gì
Làm việc này này
Ừ nhỉ, làm thôi
Làm được nửa thì nghĩ lại
Nghĩ lại được nửa thì làm
Cộng hai nửa ra một rưỡi
Toán lớp một có gì khó
Bấm đốt ngón tay
Thiếu ngón, mượn ngón chân
Cởi giày để tính tiếp
Đồng nghiệp xin tính nhẩm
Tính nhẩm ra số âm
Số âm là số có hồn
Hồn lìa khỏi xác
Gọi hồn về họp daily
Hồn báo cáo: hôm qua lìa xác
Hôm nay tiếp tục lìa
Blocker: không có xác
Scrum master ghi nhận
Chuyển sang sprint sau
Sprint sau của sprint sau
Backlog dài như sông Mê Kông
Cá tra bơi trong backlog
Câu cá trong backlog
Dính ticket năm 2017
Ticket 2017 xin nghỉ hưu
Tổ chức tiệc chia tay ticket
Ticket khóc, t cũng khóc
Mở lại ticket vì nhớ
Yêu lại từ đầu với ticket
Story point bằng cảm giác
Cảm giác hôm nay là 13
Rút bài Planning Poker
Cả team cùng ra lá cà phê
Đi uống cà phê thật
Nghiêm cấm nghĩ về con voi
Đang nghĩ về con voi
Con voi trong phòng họp
Nhét voi vào tủ lạnh
Voi mở tủ thấy sếp
Sếp trốn trong tủ lạnh
Sếp cũng trốn deadline
Hai thầy trò đóng cửa tủ
Mát mẻ và bình yên
Khách gọi vào tủ lạnh
Tủ lạnh thuê bao
Vừa nghĩ vừa rung đùi
Rung đùi ra điện
Điện đủ chạy cái đèn
Đèn sáng, ý tưởng tắt
Thay bóng đèn ý tưởng
Cần mấy dev để thay bóng
Không ai, đó là lỗi phần cứng
Đẩy cho đội phần cứng
Đội phần cứng đẩy lại
Bóng chuyền trách nhiệm
Đập bóng vượt lưới
Bóng rơi trúng thực tập
Thực tập cầm bóng khóc
Dỗ thực tập bằng trà sữa
Trà sữa full topping
Topping rơi vào bàn phím
Trân châu kẹt phím Delete
Từ nay chỉ có thêm, không xoá
Repo béo lên hai cân
Cho repo đi tập gym
Repo hủy thẻ sau ba buổi
Repo đổ tại cơ địa
Cơ địa khó giảm dòng
Hút mỡ thừa cho repo
Cắt nhầm phần nạc
Khâu lại bằng chỉ đỏ
Chỉ đỏ se duyên hai branch
Hai branch cưới nhau
Đẻ ra một merge commit
Merge commit giống ông ngoại
Ông ngoại là git subtree
Gia phả git khó đọc quá
Treo gia phả lên tường
Cháu nào phá thì git blame
Blame ra ông tổ
Thắp nhang xin lỗi ông tổ
Ông tổ báo mộng: do DNS
Tỉnh dậy kiểm tra DNS
Ông tổ nói đúng
Phong thánh cho DNS
Rước kiệu DNS quanh làng
Làng mất mạng ba ngày
Dân làng ra ngoài chơi
Phát hiện ra mặt trời
Mặt trời chói quá, vào lại
Chỉnh độ sáng mặt trời
Mặt trời không có dark mode
Gửi feature request cho mặt trời
Mặt trời đóng issue
Lý do: works as intended
Đành mua rèm
Kéo rèm làm người dơi
Người dơi không ngủ đêm
Gotham cũng thiếu tester
Joker viết code backend
Hèn gì toàn trò đùa
Cười không nổi nhưng cười
Cười bằng JavaScript
Cộng chuỗi với nỗi đau
Mảng rỗng bằng false à
Đừng hỏi JavaScript vì sao
JavaScript cũng không biết
Ôm JavaScript vào lòng
Gai đâm vào lòng
Rút gai ra từng cái
Nhím cũng cần được yêu
Yêu nhím bằng găng tay
Mua găng tay trên mạng
Găng tay một chiếc
Hỏi shop chiếc còn lại
Shop bảo giao đợt sau
Đợt sau là kiếp sau
Đánh giá một sao rồi khóc
Shop gọi điện khóc theo
Thôi cho năm sao
Bị thao túng tâm lý
Thao túng lại con vịt cao su
Con vịt cao tay hơn
Vịt cho t về vườn
Về vườn trồng server
Tưới server bằng nước mưa
Server nảy mầm
Thu hoạch được ba con bug
Bug hữu cơ không thuốc trừ sâu
Bán bug sạch ở siêu thị
Dán tem VietGAP cho bug
Xuất khẩu bug sang Mỹ
Bị đánh thuế 46 phần trăm
Quay về thị trường nội địa
Ưu tiên bug Việt
Bug Việt chất lượng cao
Tự hào quá, khóc tiếp
Khăn giấy tính vào chi phí
Kế toán từ chối khăn giấy
Kế toán xin một tờ
Cả phòng cùng khóc cho vui
Gõ một dòng nghỉ mười phút
Nghỉ mười phút quên dòng nào
Đếm lại từ dòng đầu
Dòng đầu là import buồn
Buồn chưa được dùng tới
Linter bảo xoá buồn đi
Xoá buồn xong hết việc
Hết việc lại sợ mất việc
Giả vờ còn nhiều việc lắm
Thở dài cho sếp nghe
Sếp thở dài to hơn
Thi thở dài toàn công ty
Giải nhất: phòng kế toán
Giải khuyến khích: cái điều hoà
Điều hoà phát biểu cảm nghĩ
Phát biểu nhỏ nước xuống bàn
Hứng nước bằng cốc của sếp
Sếp uống rồi
Sếp khen nước mát
Không ai nói gì
Giữ bí mật tới lúc nghỉ hưu
Nghỉ hưu năm 2087
Lương hưu bằng voucher
Voucher hết hạn 2086
Cháu hỏi ông làm nghề gì
Ông gõ phím và than thở
Than thở full stack
Cháu đòi làm YouTuber
Gật đầu cho cháu theo nghề
Quay lại việc chính nào
Việc chính là việc nào
Hình như là câu hỏi của bạn
Đọc lại câu hỏi lần nữa
Câu hỏi hay đấy
Khen để câu giờ thôi
Nói thật là đang bí
Bí thì nấu canh
Canh bí thiếu tôm khô
Chạy ra chợ mua tôm
Quên ví ở nhà
Nợ cô bán tôm
Cô bán tôm nhớ mặt
Về bằng đường khác
Đường khác có chó
Chạy nhanh hơn benchmark
Phá kỷ lục cá nhân
Tới nhà quên mua tôm
Nấu canh bí không
Canh ngọt bất ngờ
Lời giải nằm trong nồi canh
Múc lời giải ra bát
Mời bạn nếm thử
Khoan, còn nóng
Đánh răng xong uống nước cam
Quên mất đang định làm gì
Đi vào phòng quên vào làm chi
Đi ra, nhớ lại, đi vào, quên tiếp
Tìm điện thoại bằng đèn pin điện thoại
Gọi điện hỏi điện thoại mình ở đâu
Tìm kính khi đang đeo kính
Đẩy cửa có chữ kéo
Kéo cửa có chữ đẩy
Vẫy tay với người vẫy người khác
Nói chào buổi sáng lúc bảy giờ tối
Trả lời bạn cũng vậy khi bồi bàn chúc ngon miệng
Ợ một cái ra ý tưởng
Ý tưởng dở, ợ lại
Ngứa lưng đúng chỗ không với tới
Gãi lưng vào khung cửa như gấu
Nằm nghĩ cách dậy
Dậy nghĩ cách nằm
Đặt báo thức để tắt báo thức
Ngủ trưa thức dậy không biết năm nào
Mặt in hằn hoa văn cái gối
Ngáy to tự làm mình giật mình
Nằm mơ đang làm việc, đòi lương
Ăn no rồi mới tập, tập xong lại đói
Hít đất được một cái rưỡi
Nửa còn lại nằm luôn
Bụng sáu múi gộp thành một
Giảm được nửa ký nhờ cắt tóc
Uống nước lọc thấy mình lành mạnh
Ăn rau để có quyền ăn gà
Bánh rơi xuống đất, nhìn quanh, nhặt
Ba giây thôi, vi khuẩn chưa kịp thấy
Vi khuẩn thấy rồi, nó chê
Mở gói bánh nửa là không khí
Không khí này đắt ghê
Trà sữa hết mà trân châu còn
Khóc vì trân châu còn mà trà sữa hết
Cầm ly nước đi vòng quanh bàn suy tư
Để ly ở đâu mất rồi
Pha cà phê quên cho cà phê
Pha mì quên cho nước
Húp nước mì đọc log
Log cay hơn mì
Đổ nước mắm vào bug cho đậm
Kho bug với nước dừa
Bug kho quẹt chấm rau luộc
Nêm thêm muỗng logic
Hết logic, thay bằng bột ngọt
Rang muối cái exception
Hấp xả con null pointer
Null pointer nhạt quá
Undefined chấm muối ớt
Lên men cái ticket này
Ticket chua rồi, vẫn làm
Nhốt bug vào lọ dán nhãn
Cho bug ăn để nó không quậy
Hát ru cho bug ngủ
Bug ngáy to quá
Bug đi học thêm về thông minh hơn
Bug tốt nghiệp loại giỏi
Bug xin nhập hộ khẩu
Bug đăng ký tạm trú trong RAM
Mời bug uống trà nói chuyện phải quấy
Bug nói cũng có lý
Bug dắt vợ con về ra mắt
Dỗ stack trace đừng khóc
Stack trace dài hơn sớ Táo quân
Đọc lỗi bằng giọng Morgan Freeman
Lỗi nghe hay hẳn
Đọc lỗi bằng giọng bán bánh mì
Phủ khăn lên server coi như không thấy
Server đổ mồ hôi
Quạt cho server bằng bìa carton
Đắp chăn cho server ngủ
Server ngáy ba chục nghìn vòng phút
Thì thầm vào tai server
Server bảo nhột
Xin lỗi server vì hôm qua lỡ lời
Mua hoa tặng server
Server dị ứng phấn hoa
Tắt đi bật lại, bí kíp gia truyền
Truyền đời thứ tư nghề tắt đi bật lại
Tổ nghề gật đầu
Tổ nghề lắc đầu
Tổ nghề đăng ký LinkedIn
Thắp hương bằng đèn LED cho an toàn
Cúng bằng ảnh con gà cho tiết kiệm
Gà trong ảnh ngó đi chỗ khác
Hỏi xin vía người code giỏi
Vía tới nhầm địa chỉ
Treo tỏi trước màn hình
Dán bùa vào nút deploy
Bùa hết hạn từ quý trước
Đeo vòng phong thuỷ chống merge conflict
Đổi hướng bàn cho hợp tuổi compiler
Compiler tuổi Dần, khó chiều
Tung xúc xắc chọn thư viện
Xúc xắc bảo đi ngủ
Hỏi quả bóng số tám
Quả bóng số tám bảo hỏi sau
Hỏi lại, nó im
Vuốt râu dù không có râu
Đẩy kính dù không đeo kính
Gõ phím thật nhanh cho giống phim
Gõ bừa mà ra vẻ hacker
Bật nhạc hacker cho có khí thế
Nhạc hay quá quên làm
Nhún theo nhạc trật ghế
Xoay ghế ba vòng lấy đà
Chóng mặt, xoay ngược lại
Ghế tụt xuống từ từ
Ghế kêu, không phải mình
Thật ra là mình
Đổ thừa cho mèo
Mèo có luật sư riêng
Mèo ngồi lên phím Delete
Mèo đã approve pull request
Hỏi ý kiến con chó
Chó bảo đi dạo đi
Chó thông minh hơn cả team
Con cá trong bể thở dài
Con nhện góc nhà hiểu hết
Nói chuyện với cái cây
Cây héo vì chán
Nói chuyện với tường, tường trả lời
Tường bảo đi khám đi
Độc thoại nội tâm hết pin
Tranh luận với chính mình và thua
Kiện chính mình ra toà
Hoà giải với bản thân
Bản thân đòi bồi thường
Tự vỗ vai khen mình
Vỗ mạnh quá, trật vai
Tự hứa lần cuối
Lần này thề luôn
Thề xong ngón tay bắt chéo
Diễn cảnh đang bận
Oscar cho vai đang bận
Nhíu mày cho có chiều sâu
Nhíu lâu quá thành nếp nhăn
Hít một hơi, quên thở ra
Thở ra bằng tai
Nghĩ bằng đầu gối
Đầu gối cũng mỏi
Xoa bụng nghĩ tiếp
Bụng góp ý hay hơn não
Não đi nghỉ mát chưa về
Não gửi bưu thiếp từ Đà Lạt
Gọi não, não thuê bao
Não chạy nền ăn hết pin
Não mở 97 tab, tab nào phát nhạc
Đóng gói não gửi bảo hành
Bảo hành não hết hạn lúc 18 tuổi
Lắc đầu nghe tiếng lộc cộc
Hai tế bào não đang chơi bóng bàn
Một tế bào xin nghỉ
Còn lại một tế bào làm hết
Tế bào đó đòi tăng lương
Chép phạt tôi sẽ không làm vậy nữa
Đứng góc phòng úp mặt vào tường
Quỳ trên vỏ sầu riêng xin lỗi
Viết bản kiểm điểm nộp cho linter
Linter chê sai dấu câu
Linter khó hơn mẹ vợ
Mẹ vợ hỏi con làm nghề gì
Nói làm IT, được nhờ sửa quạt
Sửa quạt xong được nhờ sửa tivi
Giờ thành thợ điện chính thức
Họ hàng nhờ hack nick Zalo
Bác Ba hỏi Bitcoin mua ở chợ nào
Cô Tư nhờ in hình lên áo
Giải thích cloud cho ông nội
Ông nội nhìn lên trời gật gù
Ông bảo mây hôm nay đẹp
Bà hỏi con ngồi máy cả ngày có mệt không
Dạ mệt lắm bà, có người hiểu rồi
Mẹ hỏi máy tính nóng có ăn được không
Bố bảo tắt đèn đi đỡ tốn
Bố đứng sau lưng nhìn màn hình ba phút
Bố đi rồi mới dám thở
Đổi wallpaper cho máy chạy nhanh
Dán sticker lửa cho máy mạnh hơn
Sơn đỏ laptop tăng tốc ba lần
Gắn ống pô cho bàn phím
Độ lại con chuột kêu to hơn
Chuột bị công an giao thông hỏi giấy
Đeo găng tay gõ phím cho sạch code
Clean code bằng nước rửa chén
Giặt code phơi ngoài nắng
Code phai màu còn trắng đen
Ủi thẳng code cho đỡ nhăn
Gấp code cất vào tủ
Mốc rồi, đem phơi lại
Xịt nước hoa lên code
Code smell mùi lavender
Che mũi review
Đeo khẩu trang đọc legacy
Găng tay cao su, kẹp gắp, function này
Rửa tay sau khi đụng vào file đó
Rửa tay lần hai cho chắc
Nắn nót từng dấu ngoặc
Dấu ngoặc đi lạc, đăng tin tìm
Tìm thấy ngoặc trong túi quần
Dấu chấm phẩy giận bỏ nhà đi
Năn nỉ dấu chấm phẩy về
Dấu chấm phẩy đòi ở riêng
Biến này mang thai ngoài ý muốn
Object này ly dị chưa xong
Mảng này thiếu một, đi mượn hàng xóm
Đếm từ không cho ngầu
Đếm từ một bị đuổi khỏi hội
Vòng lặp này đi hoài không về
Gửi định vị cho vòng lặp
Vòng lặp hỏi đường về nhà
Đệ quy tới bà cố nội
Bà cố nội trả về null
Hàm này gọi mà không ai nghe máy
Hàm để hộp thư thoại
Callback gọi lại lúc nửa đêm
Promise y như người yêu cũ
Await cả đời người
Async mà ai cũng chờ
Thread này đan được cái khăn
Khăn đẹp, code hỏng
Deadlock nhìn nhau đắm đuối
Hai process nhường nhau tới tối
Kill process mà lương tâm cắn rứt
Process con mồ côi, nhận nuôi
Đặt tên cho process con là Tèo
Tèo ăn 4 GB một bữa
Memory leak, lấy xô hứng
Xô đầy, đổ sang máy khác
Cache này tháng trước nấu
Hâm lại cache cho nóng
Cache thiu rồi mà tiếc
Invalidate cache, invalidate luôn cảm xúc
Garbage collector đình công
Rác tự đi tìm chủ
Heap cao như đống quần áo trên ghế
Ghế không thấy đâu nữa
Pointer chỉ lung tung, dạy lại phép lịch sự
Chỉ tay vào người khác là bất lịch sự
Kế thừa được đúng cái nợ
Đa hình như người yêu cũ
Đóng gói xong quên bỏ ruột
Trừu tượng tới mức chính mình không hiểu
Design pattern tên là Đại Khái
Kiến trúc này gọi là Kệ Nó Đi
Áp dụng nguyên lý Miễn Sao Chạy
Viết theo phong cách nước tới chân
Nước tới cổ rồi, kiễng chân
Tài liệu nằm trong đầu người nghỉ việc
Gọi hồn người viết tài liệu
Hồn lên bảo cũng không nhớ
README ghi mỗi chữ Hello
Comment ghi đừng hỏi
Hỏi thử, đúng là không nên hỏi
TODO này sinh trước cả thực tập sinh
TODO sắp đủ tuổi đi học
Tổ chức sinh nhật cho TODO ba tuổi
Hotfix nóng quá phỏng tay
Thổi phù phù cho hotfix nguội
Rollback về thời đồ đá
Người đồ đá chê code mình
Deploy bằng mắt nhắm
Mở một mắt xem sao
Nhắm lại ngay
Deploy rồi tắt chuông điện thoại
Deploy rồi bay sang nước khác
Để lại thư xin lỗi trên production
Production trả lời thư
Production bảo ta chia tay đi
Staging khóc ở góc phòng
Staging giống production trừ mọi thứ
Môi trường test ô nhiễm quá
Trồng cây trong môi trường test
Test này pass vì không test gì
Test xanh, cỏ cũng xanh, mình cũng xanh
Test flaky như thời tiết Hà Nội
Coverage 100 phần trăm, niềm tin 3 phần trăm
Mock hết, mock luôn cuộc đời
Snapshot chụp trúng lúc nhắm mắt
CI chạy chậm hơn bà đi chợ
Bà đi chợ về rồi, CI chưa
CI đỏ như mặt sau ba lon
Bấm retry bằng cả tấm lòng
Bấm retry lần này nhẹ tay hơn
Bấm retry bằng ngón út cho may
Xanh rồi, không hiểu, đừng hỏi
Chụp hình lại kẻo nó đổi ý
Đóng khung build xanh treo phòng khách
Khoe build xanh với hàng xóm
Hàng xóm hỏi build là món gì
Review bằng một mắt
LGTM là Lướt Gần Tới Mai
Approve vì tin vào tình người
Tình người vừa làm sập server
Comment sửa một chữ cho có mặt
Chờ review như chờ đò
Đò qua rồi, quên đón
Rebase trúng giờ hoàng đạo
Conflict to hơn cả phim Hàn
Giữ cả hai bên cho khỏi mất lòng
Cả hai bên cùng giận
Cherry pick trúng quả thối
Commit lúc say, sáng dậy không nhận
Commit message viết như thư tình
Commit message chỉ có dấu chấm
Squash hết tội lỗi thành một
Lịch sử git sạch như chưa từng yêu
Nhánh này tên test123abc
Nhánh final2 thật cuối cùng
Xoá nhánh mà rưng rưng
Mở issue than thở
Đóng issue vì tự ái
Issue này cần bác sĩ tâm lý
Đổi label thành duyên nợ
Estimate bằng cách nhìn trăng
Trăng khuyết, cộng thêm ba ngày
Story point tính bằng nước mắt
Sprint này đi bộ
Sprint này bò
Backlog có tầng hầm
Dưới tầng hầm có tầng hầm nữa
Backlog tự sinh sản vô tính
Kéo thẻ sang Done rồi kéo về
Thẻ mỏi chân quá
Standup nằm cho khoẻ
Hôm qua làm gì, hôm qua là hôm nào
Hôm nay làm tiếp cái hôm qua chưa bắt đầu
Có blocker không, có, là em
Retro khen nhau cho xong
Hứa cải thiện, tháng nào cũng hứa
KPI ở trên cao quá, bắc thang
Thang gãy, dời KPI xuống
OKR là gì, gật đầu cái đã
Synergy cái đã rồi tính
Dùng từ tiếng Anh cho sang
Quên nghĩa từ vừa nói
Sếp hỏi, trả lời đang optimize
Optimize là đang ăn bánh
Chuyển trạng thái sang bận suy nghĩ
Đổi avatar thành ảnh cái ghế
Ghế làm việc năng suất hơn
Gửi mail xong thấy sai tên sếp
Thu hồi mail, gửi thêm mail thu hồi
Reply all, chết cả công ty
Đính kèm file mà quên đính kèm
Gửi lại, vẫn quên
File tên moi moi moi2 cuoi
Mở file, là file cũ
Lưu ở Desktop, Desktop là bãi rác
Tìm file bằng trí nhớ, trí nhớ 404
Font chữ này làm mình đói
Màu này giống nước rau muống
Đổi sang màu nước mắm cho ấm
Bo góc cho mềm lòng khách
Bóng đổ đẹp mà chân bàn đổ theo
Khách bảo thiếu linh hồn, đi gọi hồn
Linh hồn tính thêm VAT
Chỉnh lại cho trẻ trung, thêm cái nón ngược
Khách ngủ, đừng gọi
Nhắn khách đã xem, chưa trả lời, năm thứ hai
Hoá đơn gửi vào hư không
Hư không bảo cuối tháng
Tiền về chưa, nhìn ra cửa
Lương chào mình rồi chạy
Đuổi theo lương vấp dép
Ví mỏng hơn MacBook Air
Số dư đọc như số phòng trọ
Giàu nhất lúc chơi cờ tỷ phú
Mua trà sữa trả góp
Vay não của đồng nghiệp
Đồng nghiệp cũng đang vay
Lãi suất não 20 phần trăm
Cầm cố nụ cười
Bán lại nỗi buồn, chưa ai mua
Thanh lý chất xám, xám thật
Cho thuê mặt tiền trên trán
Trán rộng thêm hai phân
Tóc bay theo gió, bay luôn
Gội đầu đếm quân số
Còn ba cọng, chia ca trực
Cọng thứ ba xin nghỉ phép
Lưng kêu như mở cửa kho
Đầu gối báo bão số bốn
Ngồi thiền ngủ gật, giác ngộ cái gối
Đi khám bác sĩ bảo bớt code
Đổi bác sĩ
Uống trà thảo mộc, vị như README
Bật nến thơm mùi deadline
Mưa rồi, đồ còn phơi
Chạy ra rút đồ, tạnh
Phơi lại, mưa
Trời trêu mình đấy
Muỗi đốt đúng ngón gõ phím
Đập muỗi trúng phím Enter
Enter rồi, thôi kệ
Vừa bấm Yes mà không đọc
Đọc lại mới thấy ghê
Không sao, chắc không sao, có sao
Ngân nga cho quên sợ
Sợ mà vẫn ngân nga
Đóng laptop nhẹ nhàng như không biết gì
Mở lại, nó vẫn nhớ
Màn hình xanh, bầu trời cũng xanh
Con trỏ nhấp nháy như đang chê
Nháy lại với con trỏ
Thi trừng mắt với terminal
Terminal thắng
Xin terminal một cơ hội nữa
Terminal bảo command not found
Tình cảm cũng not found
Gõ sudo cho nó sợ
Sudo mà nó vẫn hỏi mật khẩu, tổn thương
Chmod 777 trái tim
Trái tim read only
Ping người ta, request timeout
Traceroute tới trái tim em, lạc ở Singapore
Localhost là nơi bình yên nhất
Về localhost với mẹ
Mẹ hỏi localhost ở quận mấy
Dịch code sang tiếng Nghệ
Chạy mô rứa răng không chạy
Dịch sang tiếng Quảng, ai cũng bó tay
Code giọng miền Tây, hết trơn lỗi rồi nghen
Lỗi bằng tiếng Pháp cho lãng mạn
Hét vào code cho nó sợ
Code hét lại
Ngồi xích lại gần code tâm sự
Code kể chuyện buồn hơn
Cùng khóc với code
Lau màn hình, hoá ra không phải bụi
Vết bẩn này là bug thật
Cạo bug bằng móng tay
Mẻ móng, bug vẫn đẹp
Lấy keo con voi dán logic
Dính tay vào logic rồi
Logic này mua ở chợ trời
Bảo hành logic một đi không trở lại
Nhìn đời bằng ternary
Đời là if mà thiếu else
Đời là cái switch quên break
Đời cho chanh, chanh cũng lỗi
Vắt chanh ra exception
Pha exception với đường
Uống xong thấy đời còn chua
Vẫn cười, răng dính rau
Răng dính rau từ sáng, không ai nói
Bạn bè tệ thật
Đi tìm bạn tốt trên npm
Bạn tốt đã deprecated
Fork bạn mới
Star cho mẹ một cái
Mẹ có hai nghìn star
Đang chạy, đừng rung bàn
Ai rung bàn vậy
Là chân mình
Chân ơi bình tĩnh
Chân bảo không, tao lo
Cả người họp khẩn
Tay phải tố tay trái lười
Ngón út đòi bảo hiểm vì phím Ctrl
Ngón giữa xin phát biểu
Không cho ngón giữa phát biểu
Mời ngón cái lên khen
Like cho mình vì đã cố
Cố thêm tí nữa thì ngủ
Ngủ rồi thì khỏi cố
Triết lý ghê chưa
Viết triết lý lên giấy vệ sinh
Hết giấy đúng lúc hay nhất
Sách bán chạy: Bảy Thói Quen Nằm
Diễn giả truyền cảm hứng ngủ quên
Vỗ tay cho người dám nằm
Nằm cũng là một loại kiến trúc
Kiến trúc nằm ngang, horizontal scaling
Mập lên là vertical scaling
Ăn thêm bát nữa để scale
Auto scaling mỗi dịp Tết
Tải cao quá, tụt quần
Kéo quần lên làm tiếp
Tự tin bước ra, quên kéo khoá
Khoá phiên bản, khoá luôn quần
Thắt dây an toàn cho function
Function say xe
Dừng xe cho function ói
Lau sạch, đi tiếp
Gần tới rồi, còn 400 cây
Hỏi tới chưa lần thứ chín
Tới rồi, nhầm chỗ
Quay đầu không được, đường một chiều
Đi luôn, biết đâu đẹp
Đẹp thật, mà không có mạng
`)

/** The phrases of each theme, by theme name. */
/** Double meanings: harmless as code talk. `/theme-hud spicy off` hides them. */
export const SPICY = phrases(`
Cắm vào mãi không được, xoay lại đầu USB
Lần ba mới đúng chiều, USB mà
Từ từ thôi, cổng này còn mới
Hơi chật, đẩy nhẹ dây mạng vào
Nhanh quá, chưa kịp gì đã xong build
Build có ba giây, ngại ghê
Lần đầu nên hơi run, deploy ấy
Anh có dùng bảo vệ không, tường lửa ấy
Nhớ dùng bảo vệ trước khi kết nối
Quên bảo vệ, giờ chờ kết quả scan
Tắt đèn rồi hẵng làm, bật dark mode
Làm trong tối mới có cảm giác, dark mode
Đêm nay thức với em nhé, server
Em ấy nóng quá, nhiệt độ CPU 90
Sờ vào thấy nóng ran, cục sạc
Cởi từng lớp một, đang bóc middleware
Lột sạch rồi, còn mỗi HTML
Không mặc gì cả, trang chưa load CSS
Nhìn trần trụi quá, thiếu mỗi CSS
Đừng nhìn, chưa mặc CSS
Vào sâu nữa đi, còn sáu thư mục
Sâu quá rồi, đệ quy dừng lại
Ra vào liên tục, đọc ghi ổ đĩa
Lên xuống nhịp nhàng, biểu đồ traffic
Đang cao trào thì mẹ gọi, họp demo
Sắp tới rồi, sắp tới rồi, 99 phần trăm
Tới rồi, thở phào, 100 phần trăm
Chưa tới mà nó đã tắt, pin yếu
Xong rồi nằm thở, quạt tản nhiệt
Làm phát nữa không, retry ấy
Nghỉ năm phút rồi làm hiệp hai, CI
Hiệp hai lâu hơn hẳn, build không cache
Hôm nay anh không lên nổi, server
Uống thuốc rồi vẫn không lên, restart đi
Lên được ba giây lại xìu, container
Đứng được cả đêm, uptime đáng nể
Kích thước không quan trọng, bundle thì có
To quá không nhét vừa, file đính kèm
Nén lại cho vừa rồi hẵng nhét
Nhỏ mà có võ, thư viện 2 KB
Dài quá, ai nuốt nổi pull request này
Mềm quá không làm ăn được, deadline
Cứng quá, bẻ không cong, yêu cầu của khách
Bôi trơn quy trình trước đã
Trơn tru ghê, nhờ bôi keo tản nhiệt
Hai đứa dính nhau rồi, coupling chặt quá
Tách ra đi, coupling thế kia ai nhìn
Làm ba người có ổn không, merge ba chiều
Đổi tư thế cho đỡ mỏi, ngồi thẳng lưng lên
Tư thế này đau lưng lắm, ghế công thái học đâu
Làm trên bàn cũng được, laptop mà
Rên khe khẽ, quạt laptop đấy
Hàng xóm gõ tường vì tiếng động, bàn phím cơ
Khoá cửa chưa, mutex ấy
Có người đang ở trong, chờ mutex
Kéo rèm lại, sắp chia sẻ màn hình
Đừng dừng lại, tiến trình đang chạy ngon
Nhẹ tay thôi, legacy đấy
Mạnh tay lên, phím Enter kẹt
Chỗ đó, đúng chỗ đó, dòng 42
Lên tí nữa, qua trái tí, thôi quá rồi, scroll
Sáng dậy không nhớ đã làm gì với ai, git log
Tối qua ai commit gì với em
Tình một đêm với framework lạ
Sáng ra framework đi mất, để lại node_modules
Trễ hai tuần rồi, lo quá, deadline ấy
Que hiện hai vạch, sóng wifi yếu
Hai vạch rồi, ra ban công bắt sóng đi
Có bầu không khí căng thẳng ở phòng họp
Thả rông biến toàn cục, mát mà nguy
Mở khoá từ từ, đừng giật, file nén
Xem lén phần private, bị compiler bắt
Đừng đụng vào chỗ private của người ta
Public hết ra thế kia không ngại à
Tay để đâu đấy, để lên bàn phím
Nút nhỏ quá, sờ mãi mới thấy, nút reset
Ấn giữ mười giây, rung lên là được, tai nghe
Rung rồi, có tin nhắn của sếp
Chờ em tắm đã, câu cuối cùng trước khi offline
Lên giường với laptop, laptop nóng hơn người yêu
`)

/** Endings that a short phrase of a theme can take. Each starts with a comma or a space. */
export const TAILS: Phrases = [
  ' trong lúc chờ CI',
  ', sếp vẫn chưa hay',
  ', tester lắc đầu',
  ', hàng xóm vỗ tay',
  ', mẹ mà biết là chết',
  ', mèo nhìn khinh bỉ',
  ', lương vẫn thế',
  ', rồi đổ cho thực tập sinh',
  ', không ai hỏi vì sao',
  ', lần thứ tư trong ngày',
  ', mặt tỉnh bơ',
  ', tim đập thình thịch',
  ', tay run run',
  ', miệng lẩm bẩm',
  ', nửa đêm nghe rợn người',
  ', ai cũng giả vờ không thấy',
  ', khách bảo chưa đủ wow',
  ', ghi vào CV luôn',
  ', tính phí ngoài giờ',
  ', đúng quy trình đàng hoàng',
  ', theo tài liệu năm 2009',
  ', Stack Overflow bảo thế',
  ', AI cũng khuyên vậy',
  ', xong tự khen mình',
  ', tổ nghề phù hộ',
  ', đã xin phép vợ',
  ', bằng cả tấm lòng',
  ', bằng một tay',
  ', nhắm một mắt',
  ', vừa làm vừa hát bolero',
  ', không kịp thay quần',
  ', quên luôn ăn trưa',
  ', chó cũng ngạc nhiên',
  ', bà bán xôi biết hết rồi',
  ', camera quay lại cả',
  ', chuyện này đừng kể ai',
  ', ơ kìa',
  ', thề là lần cuối',
  ', mai tính tiếp',
  ', có hoá đơn đỏ',
  ', chuẩn ISO luôn',
  ', công an phường gật đầu',
  ', dân mạng dậy sóng',
  ', báo mai đăng tin',
  ', cả xóm ra xem',
  ', trời bỗng đổ mưa',
  ', nhạc nền nổi lên',
  ', slow motion ba giây',
  ', chưa kịp chụp hình',
  ', cười không nhặt được mồm',
  ', hậu quả tính sau',
  ', nghe cũng hợp lý',
  ', đau nhưng mà vui',
  ', vì đam mê',
  ', vì miếng cơm manh áo',
  ', đứng tim luôn',
  ', ba bà hàng xóm bàn tán',
  ', kỷ lục phường',
  ', thầy bói đã cảnh báo',
  ', git blame ra tên mình',
  ', rồi giả vờ ngủ',
]

/** Who, did what, and when: any three make a sentence. */
export const WHO: Phrases = [
  'Con mèo của sếp',
  'Bà bán xôi',
  'Ông Ba hàng xóm',
  'Thực tập sinh ngày đầu',
  'Máy in tầng ba',
  'Con vịt cao su',
  'Người yêu cũ của server',
  'Cụ Rùa Hồ Gươm',
  'Chú bảo vệ',
  'Con gà cúng',
  'Robot hút bụi',
  'Anh shipper',
  'Cô lao công',
  'Mẹ của compiler',
  'Thầy bói online',
  'Con ma phòng họp',
  'Tester đang giận',
  'Cái ghế xoay',
  'Bác tổ trưởng dân phố',
  'Con cá vàng',
  'Ông Táo',
  'Bụt',
  'Crush của junior',
  'Cây xương rồng trên bàn',
  'Tủ lạnh công ty',
  'Khách hàng khó tính',
  'Con bug đầu đàn',
  'Dev mất ngủ',
  'Con chó nhà bên',
  'Nồi cơm điện',
  'Hội phụ huynh của các biến',
  'Cá mập cắn cáp',
  'Bà nội của Docker',
  'Chị kế toán',
  'Dấu chấm phẩy đi lạc',
  'Con khỉ gõ phím',
  'Cục sạc dự phòng',
  'Ông chú livestream',
  'Đội trưởng đội dân phòng',
  'Con lười làm ca đêm',
  'Hội đồng chấm code',
  'Anh xe ôm',
  'Con trâu biết Python',
  'Ma cà rồng ăn chay',
  'Người ngoài hành tinh',
  'Tô bún bò',
  'Sư phụ kiếm hiệp',
  'Bạn cùng phòng',
  'Con ốc sên trưởng dự án',
  'Vợ sếp',
]
export const DID: Phrases = [
  'ngồi họp với cái máy in',
  'lén deploy lên production',
  'xin tăng lương',
  'hát bolero cho server nghe',
  'đuổi con bug quanh hồ',
  'ngủ quên trên bàn phím',
  'review code bằng mắt cá',
  'đòi nợ con trỏ null',
  'gõ sudo bằng khuỷu tay',
  'bán vé số cho router',
  'khóc vì dấu ngoặc',
  'úp mì trên CPU',
  'tỏ tình với linter',
  'mở tiệm rửa cache',
  'cãi nhau với CSS',
  'dắt bug đi dạo',
  'đọc README thành tiếng',
  'nhảy dây bằng cáp mạng',
  'giấu lỗi dưới thảm',
  'xem bói cho commit',
  'đánh cờ với load balancer',
  'rủ firewall đi nhậu',
  'tập yoga với kubernetes',
  'ăn vụng token',
  'livestream sửa bug',
  'thả thính database',
  'đòi ly hôn với framework',
  'nuôi cá trong server',
  'bấm nút đỏ cho vui',
  'viết đơn xin nghỉ hộ bug',
  'dạy vẹt đọc regex',
  'đóng vai trưởng phòng',
  'cúng rằm cho CI',
  'mặc cả giá RAM',
  'xăm chữ undefined',
  'chạy trốn cuộc họp',
  'đấm bốc với backlog',
  'sấy tóc bằng quạt laptop',
  'gọi điện cho localhost',
  'bơi trong hồ dữ liệu',
  'trồng rau trong rack',
  'đi thi hoa hậu backend',
  'mời deadline uống trà',
  'bẻ khoá tủ lạnh',
  'lắc xí ngầu chọn kiến trúc',
  'massage cho con chuột',
  'xếp hàng mua dấu phẩy',
  'phỏng vấn cái gương',
  'nấu lẩu bằng nhiệt card đồ hoạ',
  'đổ thừa cho sao Thuỷ',
]
export const WHEN: Phrases = [
  'lúc ba giờ sáng',
  'giữa cuộc họp cổ đông',
  'trước mặt khách',
  'trong thang máy',
  'đúng ngày lương về',
  'khi mẹ gọi ăn cơm',
  'dưới gầm bàn',
  'trên nóc toà nhà',
  'mà quên mặc quần',
  'vì cá cược một ly trà sữa',
  'như chưa có gì xảy ra',
  'đêm giao thừa',
  'giữa ngã tư',
  'trong nhà vệ sinh nữ, đi nhầm',
  'bằng tiếng Nhật',
  'với nụ cười bí hiểm',
  'theo lời thầy bói',
  'lần thứ một trăm',
  'rồi đăng lên TikTok',
  'trong bộ đồ khủng long',
  'giữa cơn bão số tám',
  'ngay trước giờ demo',
  'và được cả xóm cổ vũ',
  'mà không ai cản',
  'dưới ánh trăng',
  'trong khi CI cháy',
  'ở quán trà đá',
  'cho kịp deadline hôm qua',
  'vì tưởng là chủ nhật',
  'bằng tiền quỹ lớp',
  'theo phong cách Hàn Quốc',
  'mặc cho tester gào thét',
  'rồi giả vờ mất trí nhớ',
  'khi camera đang bật',
  'trên chuyến xe buýt số 8',
  'để gây ấn tượng với crush',
  'trong đám cưới người yêu cũ',
  'vì một gói mì tôm',
  'và xin giữ kín danh tính',
  'sau bảy lon bia',
  'giữa tiếng nhạc đám ma',
  'như một vị thần',
  'rất chậm và rất ngầu',
  'thay cho lời xin lỗi',
  'trên lưng con trâu',
  'đúng lúc cúp điện',
  'mà vẫn đúng quy trình',
  'vì hôm nay nắng đẹp',
  'và đòi hoá đơn đỏ',
  'trong sự ngỡ ngàng của linter',
]

export const VERBS = {
  'Noel': phrases(`
Gói quà
Kéo xe tuần lộc
Treo tất
Rung chuông
Trang trí cây thông
Nướng bánh gừng
Đếm quà ngoan
Buộc nơ hộp quà
Đánh bóng chuông vàng
Cho tuần lộc ăn cà rốt
Dò danh sách bé ngoan
Chui ống khói
Kẹt trong ống khói
Đắp người tuyết
Gắn mũi cà rốt
Quấn đèn nháy quanh cây
Gỡ rối dây đèn nháy
Đặt ngôi sao lên ngọn cây
Pha ca cao nóng
Thả kẹo dẻo vào ca cao
Hát Jingle Bells
Lạc nhịp bài thánh ca
Đan khăn len
Đan áo len xấu nhất năm
Viết thư gửi ông già Noel
Đọc thư từ Bắc Cực
Đóng tem thư Bắc Cực
Xếp hàng ở xưởng đồ chơi
Dạy yêu tinh viết code
Họp giao ban với yêu tinh
Tra dầu xe trượt tuyết
Thay đèn cho mũi Rudolph
Nạp GPS cho tuần lộc
Trượt tuyết xuống đồi
Ném bóng tuyết
Né bóng tuyết
Đốt lò sưởi
Hơ tay bên lò sưởi
Nướng gà tây
Phết mật ong lên giăm bông
Cắt bánh khúc cây
Trộm bánh quy của ông già
Rót sữa cho ông già Noel
Đếm ngược tới Giáng sinh
Giấu quà dưới gốc cây
Lắc hộp quà đoán đồ
Bóc quà sớm
Gói lại quà bóc trộm
Tìm đầu cuộn băng keo
Cắt giấy gói bị lệch
Gói quà hình thù kỳ lạ
Treo vòng nguyệt quế
Đứng dưới cây tầm gửi
Hứng bông tuyết đầu mùa
Soi hình bông tuyết
Quét tuyết trước cửa
Xúc tuyết khỏi production
Chờ tuyết rơi ở Sài Gòn
Mặc áo phao giữa 30 độ
Chen chân ở nhà thờ Đức Bà
Chụp ảnh với cây thông
Dựng hang đá
Thắp nến đêm Giáng sinh
Phát kẹo gậy
Bẻ đôi cây kẹo gậy
Xây nhà bánh gừng
Sửa mái nhà bánh gừng
Ăn luôn nhà bánh gừng
Chỉnh lại bộ râu trắng
Độn bụng cho vừa áo đỏ
Tập cười ho ho ho
Kiểm kho than cho bé hư
Đổi than lấy commit sạch
Gói bug làm quà
Tặng test xanh cho team
Giao quà đúng deadline
Bay vòng quanh trái đất
Hạ cánh trên mái nhà
Đi nhẹ kẻo trẻ con thức
Phủi tuyết trên bàn phím
Ủ rượu vang quế
Rắc đường bột lên code
Bật nhạc Mariah Carey
Chờ Mariah rã đông
Trốn Last Christmas
Xem lại Ở nhà một mình
Săn sale Giáng sinh
Dán nhãn từ Bắc Cực
Kiểm tra bằng lái xe trượt
Thổi bụi hộp trang trí
Tìm bóng đèn cháy trong dây
Đếm lại chín con tuần lộc
Rudolph xin nghỉ ốm
Mượn đèn pin thay Rudolph
Đàm phán lương với yêu tinh
Yêu tinh đình công đòi bánh
Ký tên lên thiệp giáng sinh
Viết thiệp cho hàng xóm
Ủi phẳng áo choàng đỏ
Khâu lại túi quà thủng
Rơi quà dọc đường bay
Quay lại nhặt quà rơi
Xin phép không lưu cất cánh
Khai báo hải quan túi quà
Tìm nhà không có ống khói
Vào nhà bằng cửa sổ
Bị chó đuổi đêm Noel
Ăn hết bánh quy nhà số 7
Uống sữa nhà thứ một nghìn
Đau bụng vì nhiều sữa
Gắn chuông cho con mèo
Mèo trèo lên cây thông
Dựng lại cây thông đổ
Quét lá thông rụng
Cây thông nhựa thiếu một cành
Quay cây che chỗ trọc
Xịt tuyết giả lên cửa kính
Hấp rượu vang nóng
Rắc quế lên ca cao
Nặn yêu tinh bằng bột
Bánh gừng gãy mất chân
Dán chân bánh gừng bằng đường
Đoán quà bằng cách ngửi
Giả vờ bất ngờ khi mở quà
Lại được tặng tất
Đổi quà trong bốc thăm
Bốc trúng tên chính mình
Mua quà phút chót
Hết giấy gói, dùng báo cũ
Nghe Last Christmas lần 50
Đứng hát trước cửa nhà người
Tuyết giả rơi vào cổ áo
Trượt chân trên băng
Đắp thêm bạn cho người tuyết
Người tuyết xin điều hoà
Người tuyết chảy ở Sài Gòn
Phân loại thư theo quốc gia
Trả lời thư bé Tí
Bé Tí xin PS5
Kiểm tra kho hết PS5
Sao lưu danh sách bé ngoan
Danh sách bé hư dài hơn
Xin vào danh sách ngoan phút chót
`),
  'Halloween': phrases(`
Khuấy vạc
Niệm chú
Khắc bí ngô
Cưỡi chổi
Triệu hồi bug
Đuổi ma
Nấu thuốc độc
Gọi hồn server cũ
Lục nghĩa địa code
Đào mộ legacy code
Nói chuyện với zombie process
Tiễn zombie process
Bôi tỏi lên bàn phím
Đóng cọc ma cà rồng
Phơi nắng ma cà rồng
Hú dưới trăng tròn
Cạo lông người sói
Quấn băng xác ướp
Gỡ băng xác ướp
Thắp nến trong quả bí
Moi ruột bí ngô
Nấu súp bí ngô
Xin kẹo từng nhà
Giấu kẹo ngon nhất
Đếm kẹo xin được
Cho kẹo hay bị ghẹo
Thử áo choàng đen
Mài răng nanh
Tô mặt trắng bệch
Giăng mạng nhện
Quét mạng nhện trong repo
Nuôi nhện trong tủ
Thả dơi bay đêm
Dỗ con mèo đen
Đi ngang gương lúc nửa đêm
Gõ cửa nhà hoang
Bước lên cầu thang cọt kẹt
Bật đèn pin dưới cằm
Kể chuyện ma cho compiler
Nghe tiếng động dưới gầm
Kiểm tra gầm giường
Trùm chăn kín đầu
Trừ tà cho pipeline
Yểm bùa lên CI
Giải lời nguyền merge conflict
Phá phong ấn file config
Đọc cổ thư stack trace
Vẽ vòng tròn triệu hồi
Triệu nhầm quỷ dependency
Trả quỷ về địa ngục
Ký khế ước với quỷ
Đọc kỹ khế ước với quỷ
Xem bói quả cầu pha lê
Trải bài tarot
Bốc trúng lá The Tower
Lắc bàn cầu cơ
Hỏi cầu cơ nghiệm bài
Thêm mắt kỳ nhông
Bỏ lông quạ vào nồi
Nếm thử thuốc độc
Tìm thuốc giải
Hẹn giờ nửa đêm
Đếm mười hai tiếng chuông
Lạc trong mê cung ngô
Chạy khỏi người cưa máy
Đừng chia nhóm ra tìm
Vấp ngã đúng lúc bị đuổi
Khởi động xe không nổ
Lau vết máu giả
Nhảy cùng bộ xương
Xếp lại bộ xương
Mượn đầu kỵ sĩ
Dạo nghĩa trang đêm
Mời ma ăn tối
Phỏng vấn con ma
Ma cũng sợ deadline
Bắt ma trong bộ nhớ
Đuổi memory leak ám nhà
Nhát ma tester
Hoá trang thành senior
Mặc đồ ma đi họp
Nhai kẹo tròng mắt
Uống trà đầu lâu
Soi mắt đỏ trong bóng tối
Đêm nay không ai ngủ
Tắt đèn đếm tới ba
Rút phích con búp bê
Mua chổi bay trả góp
Chổi bay hết pin giữa trời
Đăng kiểm chổi bay
Đo nồng độ cồn phù thuỷ
Tìm mắt cóc loại một
Vạc sôi trào ra bếp
Lau bếp dính thuốc độc
Dán nhãn lọ nọc rắn
Phù thuỷ quên câu thần chú
Tra thần chú trên Google
Đọc ngược câu thần chú
Biến nhầm sếp thành ếch
Biến ếch lại thành sếp
Ếch quản lý tốt hơn
Ma cà rồng đi khám răng
Ma cà rồng xin suất ăn chay
Bá tước đếm từng con dơi
Quan tài có wifi
Nằm thử quan tài mới
Người sói đi triệt lông
Người sói quên lịch trăng tròn
Xác ướp hết giấy vệ sinh
Xác ướp tuột băng giữa phố
Bộ xương đi mua sữa canxi
Bộ xương lạnh thấu xương
Trả lại xương cho chó
Ma nhà bên hát karaoke
Ma xin chuyển nhà vì ồn
Nhà ma tăng giá thuê
Ký hợp đồng với chủ nhà ma
Cho ma mượn chăn
Ma đắp chăn có hai lỗ
Dạy ma đi xuyên tường lửa
Ma kẹt giữa bức tường
Bóng đèn chớp ba lần
Thang máy dừng tầng 13
Có tiếng gõ phím không người
Bàn phím tự gõ exit
Màn hình tự bật lúc 3 giờ
Email gửi từ người đã nghỉ
Commit lúc 00:00 không tác giả
Log ghi: ta vẫn ở đây
Đọc log dưới ánh nến
Nến tắt, log vẫn chạy
Hàm bị nguyền gọi chính nó
Biến toàn cục hiện hồn
Dependency từ cõi chết
Khai quật package năm 2012
Quỷ đòi tăng version
Ký tên bằng mực đỏ
Đi xin kẹo gặp nha sĩ
Bà hàng xóm phát cà rốt
Đổi ba kẹo dẻo lấy một socola
Bí ngô cười méo miệng
Bí ngô mốc sau ba ngày
Cú mèo đưa thư trễ
`),
  'Tết': phrases(`
Gói bánh chưng
Lì xì
Bắn pháo hoa
Múa lân
Dọn nhà đón Tết
Xin chữ
Hái lộc
Gói bánh tét
Canh nồi bánh chưng
Vớt bánh chưng
Rửa lá dong
Chẻ lạt buộc bánh
Ngâm nếp qua đêm
Đãi đỗ xanh
Muối dưa hành
Ngâm củ kiệu
Kho nồi thịt trứng
Sên mứt dừa
Cắn hạt dưa
Bóc hạt hướng dương
Bày mâm ngũ quả
Cầu vừa đủ xài
Chọn cành đào
Tỉa mai trước rằm
Lặt lá mai
Cầu mai nở đúng mùng Một
Dựng cây nêu
Treo câu đối đỏ
Mài mực viết thư pháp
Xếp hàng xin chữ ông đồ
Đi chợ hoa ngày 29
Chen chợ Tết
Mặc cả cây quất
Chở quất bằng xe máy
Thả cá chép
Tiễn ông Táo về trời
Táo quân báo cáo sprint
Lau bàn thờ
Rửa đống lá chuối
Giặt chăn màn cuối năm
Tổng vệ sinh node_modules
Trả nợ kỹ thuật cuối năm
Quét nhà trước giao thừa
Đừng quét nhà mùng Một
Đếm ngược giao thừa
Xem pháo hoa Bờ Hồ
Xông đất cho repo
Chọn tuổi xông đất
Xuất hành hướng Đông
Khai bút đầu xuân
Khai commit đầu năm
Bóc bao lì xì
Đếm tiền lì xì
Gửi mẹ giữ hộ lì xì
Đổi tiền mới
Nhét tiền vào phong bao
Chúc sức khoẻ ông bà
Học thuộc câu chúc
Né câu bao giờ cưới
Né câu lương bao nhiêu
Khoe áo dài mới
Đi chùa cầu may
Rút quẻ đầu năm
Giải quẻ thượng thượng
Mua muối đầu năm
Đánh bài tam cúc
Lắc bầu cua
Đặt hết vào con cua
Chơi lô tô với bà
Hô lô tô
Đánh trống múa lân
Mời lân vào nhà
Rước rồng qua phố
Ăn bánh chưng ngày thứ năm
Rán bánh chưng
Hấp giò lụa
Cắt khoanh chả quế
Nấu nồi măng khô
Luộc gà cúng
Buộc gà cánh tiên
Hoá vàng mùng Ba
Săn vé tàu về quê
Kẹt xe cửa ngõ Thủ đô
Xách quà quê lên phố
Dọn mâm cỗ thứ bảy
Rửa bát mùng Hai
Cân lại sau Tết
Lau lá dong hai mặt
Gói bánh chưng méo góc
Buộc lạt bị bung
Luộc bánh mười hai tiếng
Thêm nước sôi vào nồi bánh
Nướng khoai cạnh nồi bánh
Ngủ gật bên nồi bánh chưng
Bánh nhỏ dành cho trẻ con
Phơi củ cải làm dưa món
Thái hành khóc đón xuân
Sên mứt gừng cay mắt
Trộm mứt trước giao thừa
Giấu hộp mứt khỏi trẻ con
Lục hộp bánh Danisa
Trong hộp Danisa là kim chỉ
Bóc hạt dẻ cười không cười
Hạt dưa nhuộm đỏ môi
Đánh bóng lư đồng
Thay cát bát hương
Xếp dưa hấu lên bàn thờ
Khắc chữ Phúc lên dưa hấu
Chọn dưa bằng cách vỗ
Dán chữ Phúc ngược
Giăng đèn nháy quanh cây mai
Mai nở sớm mất rồi
Dỗ mai nở muộn
Quất rụng hết quả
Cột cành đào sau xe máy
Cành đào quẹt người đi đường
Cá chép nhảy khỏi chậu
Ông Táo quên mặc quần
Ông Táo nộp báo cáo KPI
Trời duyệt báo cáo ông Táo
Mua đồ mới cho cả nhà
Đứng ủi áo dài
Áo dài chật sau tất niên
Tất niên lần thứ tư
Chạy sô tất niên
Say tất niên quên mặc cả
Vé tàu hết trong ba giây
Ngồi ghế phụ về quê
Xếp hàng ở bến Mỹ Đình
Mang con gà lên thành phố
Bà nhét thêm chục trứng
Thưởng Tết bằng nước mắm
Thưởng Tết bằng code sạch
Gọi điện chúc Tết mạng nghẽn
Copy lời chúc gửi hàng loạt
Xem Táo Quân cùng bố
Cúng giao thừa ngoài sân
Mở cửa đón năm mới
Người đầu tiên xông đất là shipper
Lì xì cho shipper
Khoe bao lì xì dày
Bao dày toàn tờ hai nghìn
Mẹ giữ hộ tới năm 2045
Trả lời lương bằng cười trừ
Hỏi ngược cô bao giờ nghỉ hưu
Trốn vào bếp rửa bát
Thua lô tô ba ván
Hoá vàng iPhone cho cụ
`),
  'Trung thu': phrases(`
Rước đèn
Nướng bánh nướng
Ngắm trăng
Làm đèn ông sao
Phá cỗ
Nghe chị Hằng kể chuyện
Chấm bánh dẻo
Đóng khuôn bánh
Nhào vỏ bánh nướng
Vo nhân thập cẩm
Tách trứng muối
Tranh miếng trứng muối
Chọn nhân đậu xanh
Phết trứng lên mặt bánh
Trở bánh trong lò
Cắt bánh làm tám
Pha ấm trà sen
Chờ trăng lên
Đo độ tròn của trăng
Tìm chú Cuội
Níu gốc đa
Tưới cây đa cung trăng
Tưới cây đa bằng nước sạch
Hỏi thăm chị Hằng
Gửi thư lên cung trăng
Giã thuốc cùng thỏ ngọc
Cho thỏ ngọc ăn cà rốt
Bắt nhịp trống ếch
Tùng dinh dinh
Hát Chiếc đèn ông sao
Vót nan tre
Dán giấy bóng kính
Buộc khung đèn cá chép
Kéo quân chạy vòng
Thắp nến trong lồng đèn
Che gió cho ngọn nến
Thay pin đèn lồng nhạc
Tắt bài hát trong đèn pin
Đeo mặt nạ Ông Địa
Phe phẩy quạt Ông Địa
Nhảy trên mai hoa thung
Đội đầu lân
Làm chân sau con lân
Gõ thanh la
Lân ngậm giải
Phát quà cho thiếu nhi
Bày mâm cỗ trông trăng
Tỉa chó bưởi
Gắn mắt cho chó bưởi
Bóc tép bưởi
Xâu hạt bưởi phơi khô
Đốt dây hạt bưởi
Chọn hồng ngâm
Gói cốm vòng
Rang cốm lá sen
Xếp chuối trứng cuốc
Nặn tò he
Thổi con giống bột
Dạo phố Hàng Mã
Lạc giữa phố lồng đèn
Tránh tắc đường Hàng Mã
Chụp ảnh phố lồng đèn
Thả hoa đăng
Ước điều dưới trăng
Đọc thơ dưới trăng
Đối ẩm cùng Lý Bạch
Vớt trăng đáy nước
Múc trăng vào gáo
Đợi mây tan
Đuổi mây che trăng
Trải chiếu ra sân
Nghe bà kể sự tích
Trốn ngủ chờ phá cỗ
Tặng bánh cho khách hàng
Chuyền tay hộp bánh
Quay vòng hộp bánh biếu
Săn bánh giảm giá sau rằm
Đếm calo bánh nướng
Hối hận miếng thứ ba
Mở hộp bánh đẹp hơn bánh
Giữ hộp đựng kim chỉ
Khâu đầu lân bị rách
Soi thỏ trên mặt trăng
Thắp sáng cả xóm
Rước đèn quanh repo
Cuội nói dối về deadline
Nhân sen nhuyễn chưa đủ mịn
Quét hai lớp trứng cho bóng
Bánh nở phồng mất hoa văn
Cạy bánh khỏi khuôn gỗ
Gõ khuôn cho bánh rơi
Bánh hình con cá chép
Bánh hình lợn mẹ đàn con
Chia bánh thiếu một miếng
Người chia lấy miếng cuối
Bánh dẻo ngọt gắt cổ
Pha trà cho đỡ ngọt
Bánh thập cẩm nhiều mỡ phần
Nhặt hạt dưa trong nhân
Đổi nhân thập cẩm lấy đậu xanh
Bánh trà xanh cho người trẻ
Bánh chảy ra bàn phím
Biếu sếp hộp bánh to
Hộp bánh quay về với mình
Nhận lại đúng hộp đã biếu
Xếp chồng hộp bánh lên tủ
Nến cháy sém đèn giấy
Đèn ông sao gãy một cánh
Sao bốn cánh vẫn là sao
Làm đèn từ vỏ lon
Đục lỗ lon bia làm đèn
Đẩy xe đèn ống bơ
Đèn con bướm vỗ cánh
Đèn lồng hát nhạc Trung Quốc
Đi rước đèn gặp mưa
Che ô cho đèn lồng
Trẻ con xếp hàng rước đèn
Lạc đoàn rước đèn
Đi theo nhầm đoàn lân
Lân nhảy lên bàn nhựa
Lân ăn rau xà lách
Lân thở dốc giữa sân
Đuôi lân đi một đường
Đổi ca cho người múa đầu
Trống rách vẫn đánh
Đeo mặt nạ giấy bồi
Mặt nạ Trư Bát Giới
Thử kiếm nhựa Tôn Ngộ Không
Trăng tròn đúng đêm mưa
Dự báo mây che trăng
Ngắm trăng qua ảnh vệ tinh
Zoom trăng bằng điện thoại
Trăng chụp ra cái đèn đường
Chị Hằng đổi ảnh đại diện
Chú Cuội chưa nộp tiền điện
Cây đa cần tưới gấp
Trâu của Cuội ăn lúa
Thỏ ngọc xin tăng ca
Thỏ ngọc đổi chày giã thuốc
Hằng Nga trễ chuyến Apollo
Nuốt nhầm thuốc trường sinh
Hậu Nghệ bắn trượt mặt trời
`),
  'Valentine': phrases(`
Viết thư tình
Gói sô-cô-la
Cắm hoa hồng
Bắn tên Cupid
Thả thính
Hẹn hò với code
Chọn hoa cho đúng loài
Tỉa gai hoa hồng
Đếm cánh hoa yêu không yêu
Chép thơ Xuân Diệu
Mượn thơ Xuân Quỳnh
Soạn tin rồi xoá
Chờ ba chấm đang gõ
Đã xem không trả lời
Thả tim nhầm ảnh cũ
Lướt nhầm ảnh năm 2015
Mài mũi tên tình yêu
Cupid ngắm trượt
Cupid nạp lại tên
Bắn trúng nhầm người
Nung chảy sô-cô-la
Đổ khuôn trái tim
Nếm thử sô-cô-la
Ăn hết sô-cô-la định tặng
Buộc ruy băng đỏ
Xịt nước hoa lên thư
Dán tem trái tim
Đặt bàn cho hai người
Đặt bàn cho một người
Thắp nến bữa tối
Kéo ghế mời ngồi
Chia đôi hoá đơn
Tập nói trước gương
Quên sạch lời tập
Nắm tay lần đầu
Đổ mồ hôi tay
Chia nhau tai nghe
Ghép playlist chung
Hát tặng dưới cửa sổ
Ôm gấu bông
Gắp gấu bông trượt
Khoá ổ khoá trên cầu
Khắc tên lên gốc cây
Vẽ trái tim lên kính
Đọc vị crush
Hỏi crush ăn cơm chưa
Chúc crush ngủ ngon
Bị friendzone nhẹ
Thoát khỏi friendzone
Swipe phải
Match với API
Hẹn hò với documentation
Tán đổ linter
Dỗ dành type checker
Xin lỗi compiler
Làm lành với Git
Cầu hôn database
Trao nhẫn cho primary key
Ghép đôi foreign key
Tìm nửa kia của dấu ngoặc
Cam kết lâu dài với main
Commit cả thanh xuân
Merge hai trái tim
Giải conflict tình cảm
Rebase mối quan hệ
Không revert tình yêu
Rung động một nhịp
Tim đập 200 bpm
Bướm bay trong bụng
Say nắng giữa đông
Ghen với rubber duck
Giận rồi tự hết
Hờn dỗi năm phút
Mua trà sữa chuộc lỗi
Nhớ ngày kỷ niệm
Suýt quên ngày kỷ niệm
Chọn quà không bị chê
Đoán câu không sao đâu
Dịch câu tuỳ anh
Xem phim tình cảm
Khóc đoạn kết phim
Mua sẵn khăn giấy
Đi dạo Hồ Tây
Đạp vịt trên hồ
Chờ dưới mưa
Che chung một chiếc ô
Đặt hoa trước một tuần
Hoa giao nhầm cho sếp
Sếp hiểu lầm bó hoa
Giải thích bó hoa với sếp
Hoa héo trước giờ hẹn
Mua hoa ở ngã tư
Trả giá bó hồng cuối cùng
Viết thiệp sai tên
Dùng bút xoá trên thư tình
Thư tình có mục lục
Thư tình trích dẫn nguồn
Gửi thư tình qua Jira
Crush gán nhãn won't fix
Crush chuyển sang backlog
Xin feedback sau buổi hẹn
Hẹn hò có biên bản
Chọn quán ăn mất hai tiếng
Đi đâu cũng được em nhé
Không được chỗ đó
Đứng sai góc chụp ảnh
Chụp hai trăm tấm chọn một
Chỉnh ảnh cho crush trước
Quên chỉnh ảnh mình
Lái xe chậm cho lâu tới
Chở crush đi vòng Hồ Gươm
Xe hết xăng giữa buổi hẹn
Dắt xe lãng mạn
Nhường áo mưa cánh dơi
Áo khoác cho mượn không trả
Chờ tin nhắn chúc ngủ ngon
Ngủ quên lúc đang nhắn
Rep tin nhắn trong mơ
Tắt thông báo để bớt chờ
Bật lại sau mười giây
Tim lỡ một nhịp vì shipper
Đếm ngày yêu bằng cron
Kỷ niệm 1024 ngày yêu
Cãi nhau vì tab với space
Yêu xa ping 300 ms
Gọi video đứng hình
Gấu bông thay người yêu
FA có tổ chức
Tự tặng hoa cho mình
Tự khen hoa đẹp
Mua sô-cô-la giảm giá ngày 15
Ăn mừng ngày 15 giảm giá
Cupid dùng cung hết hạn
Cupid đòi đổi mục tiêu
Cupid bị cận thị
Mua kính cho Cupid
Tơ hồng rối như dây tai nghe
Ông Tơ bà Nguyệt cãi nhau
Xem tử vi hợp tuổi
Hợp tuổi nhưng khác hệ điều hành
Người yêu dùng Mac
Vượt qua khác biệt cổng sạc
Chung thuỷ với một branch
`),
  'Mùa hè': phrases(`
Bổ dưa hấu
Lướt sóng
Xây lâu đài cát
Bôi kem chống nắng
Hóng gió biển
Pha trà đá
Bơi ngửa ngắm mây
Lặn ngắm san hô
Đeo kính bơi ngược
Phơi khăn tắm
Trải khăn trên cát
Nằm dài dưới dù
Đếm sóng
Né sứa
Nhặt vỏ sò
Áp vỏ ốc nghe biển
Bắt còng gió
Đuổi theo con còng
Chôn bạn trong cát
Sóng đánh sập lâu đài
Xây lại lâu đài cát
Đào hào quanh lâu đài
Thổi phao vịt
Vá phao bị xì
Thả diều
Gỡ diều trên cây
Chơi bóng chuyền bãi biển
Ném đĩa bay
Chèo SUP
Ngã khỏi ván SUP
Chèo thuyền thúng
Kéo lưới cùng ngư dân
Nướng mực một nắng
Luộc ghẹ xanh
Bóc tôm hùm
Chấm muối ớt xanh
Vắt nước mía
Thêm tắc vào nước mía
Chặt dừa xiêm
Cắm ống hút vào dừa
Xay sinh tố bơ
Bào đá si-rô
Mút kem que
Kem chảy xuống tay
Ăn chè thập cẩm
Gặm ngô nướng
Bóc vải thiều
Tách múi sầu riêng
Lột vỏ xoài
Chấm xoài muối tôm
Đập dưa hấu
Phun hạt dưa hấu
Vợt ve sầu
Nghe ve kêu
Nhặt hoa phượng
Ép cánh phượng vào vở
Ký lưu bút
Bật quạt số ba
Giành nhau cái quạt
Hạ điều hoà 16 độ
Sốc hoá đơn tiền điện
Ngủ trưa mắc võng
Đung đưa võng dừa
Trốn ngủ trưa đi chơi
Tắm mưa
Nhảy cầu xuống sông
Bắt cá lòng tong
Câu cá không dính
Dựng lều trại
Đốt lửa trại
Nướng marshmallow
Gảy guitar bên lửa
Đếm đom đóm
Ngắm hoàng hôn
Dậy sớm đón bình minh
Ngủ quên lỡ bình minh
Cháy nắng một bên
Bôi nha đam
Đội nón lá
Lạc mất đôi dép
Rũ cát khỏi giày
Cát lọt vào bàn phím
Tản nhiệt cho CPU
Quạt mát cho server
Xin nghỉ phép
Mang laptop ra biển
Xếp vali quá cân
Lấy bớt áo ra khỏi vali
Quên mang đồ bơi
Mua đồ bơi giá du lịch
Kem chống nắng bôi lệch
Lưng cháy hình bàn tay
Đeo kính râm trong nhà
Cát trong bánh mì
Hải âu cướp bánh mì
Đuổi theo hải âu
Sóng cuốn mất chiếc dép
Vớt được dép người khác
Đi hai dép khác đôi
Sứa bơi ngang chào
Thổi kèn phao mệt đứt hơi
Phao thiên nga lật ngược
Bơi ra xa mỏi tay
Bơi vào bờ chậm rãi
Đứng tới cổ cho an toàn
Tập nhảy tháp ba mét
Leo xuống tháp ba mét
Bụng tiếp nước trước
Hồ bơi đông như chợ
Tắm biển gặp đồng nghiệp
Giả vờ không quen sếp ở biển
Trả lời email trên bãi cát
Laptop dính nước dừa
Phơi laptop dưới nắng
Xin wifi của resort
Quạt cây lắc đầu mỏi cổ
Quạt giấy quảng cáo bia
Điều hoà chảy nước
Đi siêu thị hưởng điều hoà
Đứng trước tủ kem năm phút
Kem đánh nhau với nắng
Ăn kem nhức óc
Đá bào nhuộm xanh lưỡi
Mua kem ốc quế rớt viên
Chè bưởi thêm đá
Nước sấu ngâm đường
Trà chanh vỉa hè
Mít chín thơm cả xóm
Gỡ nhựa mít dính tay
Chôm chôm cắn trúng tay
Hái trộm ổi nhà bên
Ổi chua, chạy cũng uổng
Bắt ve lột xác
Nghe ve hợp xướng 90 dB
Cúp điện giữa trưa
Nằm sàn gạch cho mát
Lăn sang ô gạch mát hơn
Thắp nến đếm muỗi
Vợt muỗi nổ tách tách
Muỗi mặc giáp chống vợt
Tắm ba lần một ngày
Mưa rào ướt đồ phơi
Chạy ra thu quần áo
`),
  'Vũ trụ': phrases(`
Phóng tên lửa
Đếm sao
Bay quanh sao Thổ
Dò lỗ đen
Gọi trạm vũ trụ
Lái phi thuyền
Đếm ngược từ mười
Nạp nhiên liệu lỏng
Châm động cơ tầng một
Tách tầng đẩy
Thoát khỏi trọng lực
Vào quỹ đạo thấp
Chỉnh quỹ đạo
Ghép nối trạm không gian
Gõ cửa trạm ISS
Đi bộ ngoài không gian
Siết ốc ngoài không gian
Đánh rơi cờ lê vào vũ trụ
Trồng khoai trên sao Hoả
Lái rover sao Hoả
Rover chụp ảnh tự sướng
Cắm cờ lên mặt trăng
Nhảy lò cò trên mặt trăng
Nhặt đá mặt trăng
Trượt vành đai sao Thổ
Né tiểu hành tinh
Đếm vệ tinh sao Mộc
Tắm bão sao Mộc
Sưởi ấm bên sao Kim
An ủi sao Diêm Vương
Đòi lại chức cho Diêm Vương
Đuổi theo sao chổi
Nắm đuôi sao chổi
Ước dưới sao băng
Bắt sóng nền vũ trụ
Nghe tiếng sao xung
Cân một hố đen
Rơi qua chân trời sự kiện
Bị kéo thành sợi mì
Chui qua lỗ sâu
Bẻ cong không thời gian
Tăng tốc gần ánh sáng
Bật động cơ warp
Nhảy siêu không gian
Tính năm ánh sáng
Đổi múi giờ thiên hà
Hỏi đường ở Andromeda
Quá giang vào ngân hà
Mang theo khăn tắm
Tính ra số 42
Vẫy tay với Voyager
Gửi đĩa vàng cho người lạ
Dịch tiếng ngoài hành tinh
Pha trà cho người sao Hoả
Ký hoà ước liên thiên hà
Giấu UFO trong garage
Xoá ảnh chụp UFO
Hạ kính James Webb
Lau gương kính thiên văn
Lấy nét tinh vân
Vẽ bản đồ sao
Nối các chòm sao
Tìm sao Bắc Đẩu
Tìm chòm sao Orion
Thổi bùng siêu tân tinh
Quét bụi vũ trụ
Gom vật chất tối
Đo năng lượng tối
Đếm photon
Săn neutrino
Uống nước không trọng lực
Đuổi theo bút bay lơ lửng
Ngủ trong túi treo tường
Ăn cơm dạng tuýp
Mặc đồ phi hành gia
Gãi mũi trong mũ kín
Kiểm tra bình oxy
Liên lạc với Houston
Chờ tín hiệu trễ 20 phút
Bay vào khí quyển
Bung dù hạ cánh
Đáp xuống biển
Thu hồi tầng đẩy
Phóng lại lần nữa
Tính lại cửa sổ phóng
Hoãn phóng vì thời tiết
Đếm ngược quên số ba
Đếm lại từ mười
Kiểm tra checklist phóng
Checklist thiếu mục mang não
Rung lắc tầng khí quyển
Nhìn trái đất nhỏ dần
Trái đất vẫn tròn nhé
Tranh cãi với hội trái đất phẳng
Vẫy tay qua cửa sổ tàu
Rửa kính cửa sổ tàu
Trạm vũ trụ rò không khí
Dán băng keo trạm vũ trụ
Tắm bằng khăn ướt
Cắt móng tay bay lơ lửng
Đuổi theo giọt nước tròn
Pizza không trọng lực
Topping bay mất
Ngủ ngược đầu cũng như nhau
Một ngày ngắm 16 bình minh
Quên hôm nay thứ mấy
Gửi ảnh selfie về nhà
Houston hỏi ăn cơm chưa
Houston đi ăn trưa
Trễ tín hiệu, nói chồng nhau
Gọi nhầm số sao Hải Vương
Sao Thiên Vương nằm nghiêng
Dựng sao Thiên Vương dậy
Mượn nhẫn của sao Thổ
Trả nhẫn thiếu một viên
Vết đỏ sao Mộc là muỗi đốt
Sao Hoả hết khoai
Rover kẹt bánh trong cát
Đẩy rover hộ một tay
Gọi cứu hộ sao Hoả
Cứu hộ tới sau bảy tháng
Đỗ phi thuyền sai chỗ
Bị phạt đỗ trên mặt trăng
Trạm sạc gần nhất 4 năm ánh sáng
Hố đen nuốt mất USB
USB trong hố đen vẫn ngược chiều
Backup vào chân trời sự kiện
Đọc giấy cảnh báo hố đen
Thời gian trôi chậm như họp
Vượt tốc độ ánh sáng bị phạt
Tắt nhạc trong chân không
Không ai nghe bạn hét
Người ngoài hành tinh seen
UFO hỏi đường về Đà Lạt
UFO hạ cánh nhầm ruộng lúa
Vẽ vòng tròn trên ruộng
Dạy người sao Hoả ăn nước mắm
Người sao Hoả xin công thức
Đổi tiền ngân hà
Tỷ giá ngân hà tăng
Săn vé thương gia lên mặt trăng
Hành tinh thứ chín mất tích
Đặt tên sao theo tên mẹ
`),
  'Hacker': phrases(`
Hack mainframe
Bẻ khoá ma trận
Săn bug
Biên dịch vũ trụ
Đọc stack trace
Gõ phím bằng cùi chỏ
Kéo mũ hoodie lên
Bật theme tối
Tắt đèn cho ngầu
Mở ba màn hình
Mở terminal thứ mười
Gõ loạn cho giống phim
Tôi vào được rồi
Theo dấu con thỏ trắng
Uống viên thuốc đỏ
Né đạn kiểu Neo
Đọc mưa chữ xanh
Ping localhost cho vui
Đào hầm SSH
Quên khoá SSH ở nhà
Xoay vòng khoá bí mật
Giấu file .env
Đổi mật khẩu 123456
Tìm mật khẩu trên giấy nhớ
Băm rồi thêm muối
Rắc thêm chút tiêu
Giải mã base64 huyền bí
Tưởng base64 là mã hoá
Dịch ngược cái máy pha cà phê
Đọc hex như đọc truyện
Lật từng bit
Đếm từ số không
Lệch một đơn vị
Tràn ngăn xếp
Đuổi con trỏ null
Hỏi thăm segfault
Thoát khỏi Vim
Mắc kẹt trong Vim
Cãi nhau tab với space
Biên dịch lại kernel
Dùng Arch cho oai
Khoe đang dùng Arch
Tắt đi bật lại
Rút dây mạng thổi bụi
Đổ lỗi cho DNS
Đúng là do DNS
Đổ lỗi cho cache
Xoá cache lần thứ năm
Xoá node_modules
Tải lại nửa internet
Chờ npm install
Chạy được trên máy t
Ship luôn cái máy t
Deploy chiều thứ Sáu
Hối hận tối thứ Sáu
Commit tên fix fix fix
Viết commit final_v2_that
Blame ra chính mình
Đọc code viết lúc 3 giờ sáng
Viết regex
Quên regex vừa viết
Có hai vấn đề vì regex
In log debug đến đây
Đặt breakpoint chiến lược
Nói chuyện với vịt cao su
Vịt cao su hiểu vấn đề
Chép từ Stack Overflow
Chép nhầm phần câu hỏi
Đọc docs sau cùng
RTFM có chọn lọc
Dò từng dấu chấm phẩy
Đóng ngoặc còn thiếu
Cân bằng cây đỏ đen
Tối ưu O(n!) thành O(1)
Đệ quy tới khi hiểu đệ quy
Chờ deadlock tự tháo
Thắng race condition
Bắt heisenbug
Bug nhìn vào là biến mất
Gọi bug là feature
Viết TODO cho kiếp sau
Rollback cuộc đời
Overclock cà phê
Ép xung bộ não
Dọn RAM trong đầu
Chạy sudo cho chắc
Gõ nhanh cho người ta sợ
Mở htop cho ngầu
Chạy cmatrix lúc sếp qua
Đeo kính râm trong phòng tối
Đeo găng hở ngón
Uống nước tăng lực thứ ba
Nhìn chữ xanh chạy
Chữ xanh là npm install
Tuyên bố đã vào hệ thống
Hệ thống là máy của mình
Mật khẩu là password123
Thêm dấu chấm than cho an toàn
Đổi mật khẩu mỗi 90 ngày
Mật khẩu mới trùng mật khẩu cũ
Quên mật khẩu trình quản lý
Hai lớp bảo mật, ba lớp quên
Mã OTP hết hạn khi vừa gõ
Đọc OTP cho chính mình
Vim có người sống trong đó
Gửi thư ra từ trong Vim
Gõ :q! bằng cả tính mạng
Nano là lối thoát
Emacs là hệ điều hành
Cài lại Linux lần thứ bảy
Linux nhận được card wifi
Ăn mừng vì có âm thanh
Driver card hình phản bội
Chỉnh dotfiles cả tuần
Dotfiles đẹp hơn sản phẩm
Đổi font code lần nữa
Chọn theme mất một ngày
Theme mới, bug như cũ
Alias gõ tắt quên nghĩa
Pipe qua năm lần grep
Grep ra chính câu grep
Awk viết xong không đọc nổi
Sed nhầm cả thư mục
Chmod 777 cho đời thoáng
Chmod lại vì sợ
Kill -9 không thương tiếc
Tiến trình zombie vẫn đứng đó
Cổng 3000 đang bận
Ai đang giữ cổng 3000
Chính t giữ cổng 3000
Đổi sang cổng 3001
Docker chạy, máy bay
Docker ăn 40 GB ổ cứng
Prune hết rồi hối hận
Image nặng hơn hệ điều hành
Kubernetes cho blog cá nhân
YAML lệch một dấu cách
Đếm dấu cách bằng thước
JSON thừa dấu phẩy cuối
Unicode tàng hình trong code
Dấu nháy cong từ Word
Copy lệnh có luôn dấu đô la
Đọc man page tới sáng
Force push rồi nín thở
Cứu bằng git reflog
Reflog là tôn giáo
Stash rồi quên mười hai lần
Cherry-pick quả chưa chín
Bisect ra commit của mình
`),
  'Mèo': phrases(`
Vờn cuộn len
Cào bàn phím
Rình con bug
Ngủ nướng
Liếm lông
Đẩy ly khỏi bàn
Ngồi lên laptop
Nằm chắn màn hình
Dẫm ra dòng code lạ
Commit bằng bốn chân
Gõ asdfghjkl bằng đuôi
Rình con trỏ chuột
Săn chấm đỏ laser
Mất dấu chấm đỏ
Vồ hụt rồi giả vờ
Chui vào thùng giấy
Chê nhà mới thích thùng
Thử thùng nhỏ hơn
Vừa thùng là vừa
Chảy thành chất lỏng
Phơi bụng ngoài nắng
Đổi chỗ theo vệt nắng
Gừ gừ khe khẽ
Nhào bột trên chăn
Duỗi người hết cỡ
Ngáp to hết cỡ
Ngủ mười sáu tiếng
Ngủ bù cho giấc ngủ
Tỉnh dậy đi ăn
Đòi ăn lúc 5 giờ sáng
Ngồi cạnh bát rỗng
Bát vơi nửa là hết
Mở hộp pate
Nghe tiếng hộp từ xa
Chê hạt loại mới
Đòi lại hạt loại cũ
Liếm súp thưởng
Uống nước trong ly người
Khều ly nước
Nhìn thẳng rồi đẩy ly
Khều đồ khỏi kệ
Leo rèm cửa
Kẹt trên nóc tủ
Meo xin cứu
Tự nhảy xuống tỉnh bơ
Chạy điên lúc 3 giờ sáng
Phanh gấp trên sàn gạch
Đứng trước cửa đòi ra
Ra rồi đòi vào
Phân vân giữa cửa
Cào sofa mới
Lơ trụ cào móng
Mài móng chuẩn bị
Rung mông lấy đà
Nhảy lên bàn bếp
Đi catwalk trên lan can
Đáp đất bằng bốn chân
Tính đường rơi
Rượt đuôi chính mình
Bắt được đuôi rồi sao nữa
Nhìn chằm chằm bức tường
Thấy thứ người không thấy
Xù lông với quả dưa leo
Khè máy hút bụi
Trốn máy hút bụi
Trốn đi thú y
Nhận ra cái lồng
Giận hai ngày
Tha lỗi vì có pate
Mang quà là con gián
Đặt chuột lên gối sen
Canh chừng sen tắm
Giám sát sen code
Chấm công cho sen
Cho phép được vuốt
Rút lại quyền vuốt
Cắn yêu một cái
Dụi đầu đánh dấu
Cuộn tròn thành bánh mì
Khoanh tay kiểu gà mái
Đếm chim qua cửa sổ
Kêu tách tách với chim
Lăn cuộn giấy vệ sinh
Gỡ len quấn quanh chân
Lãnh đạo thế giới ngầm
Lên kế hoạch thống trị
Nằm lên tài liệu quan trọng
Ngồi đúng tờ giấy cần ký
Nhai dây sạc
Cắn đứt dây tai nghe
Trốn trong tủ quần áo
Nhuộm lông lên áo đen
Chọn áo đen để nằm
Bỏ qua nhà 2 triệu
Yêu cái hộp mười nghìn
Ngồi trong túi siêu thị
Kẹt đầu trong túi giấy
Đi lùi vì đội túi
Giả vờ điếc khi gọi
Nghe tiếng pate chạy tới
Kêu như ba ngày chưa ăn
Vừa ăn cách đây năm phút
Lừa hai người cho ăn hai lần
Nôn búi lông trên thảm
Chọn thảm thay vì sàn
Xin vào nhà tắm
Vào rồi ngồi nhìn
Uống nước từ vòi
Chê bát nước mới thay
Vỗ mặt sen lúc sáng sớm
Ngồi lên ngực sen
Dí mông vào mặt sen
Thò chân qua khe cửa
Khua chân dưới cửa
Tấn công ngón chân
Rình sau rèm lộ đuôi
Đuôi tố cáo vị trí
Phục kích ở hành lang
Nhảy bổ vào không khí
Bắt ruồi trượt
Ăn luôn con ruồi
Xem cá bơi như xem tivi
Thò tay vào bể cá
Cá báo cáo quấy rối
Tắm một lần thù ba tháng
Ướt lông còn nửa con
Cắt móng cần bốn người
Đeo nơ rồi nằm bất động
Mặc áo là quên cách đi
Đi kiểu cua vì mặc áo
Xù đuôi như chổi
Gầm gừ với bóng mình
Đánh nhau với gương
Hoà với gương
Ngủ tư thế trái vật lý
Thè lưỡi quên thụt vào
Mơ thấy mười con cá
Duyệt PR bằng cái đệm thịt
Reject PR bằng cái liếc
Để dấu chân trên commit
Đi ngang camera họp
Mông vào cuộc họp khách hàng
Khách hàng khen mông đẹp
Triệu tập họp mèo xóm
Hoàng thượng thượng triều
`),
  'Phở': phrases(`
Ninh nước dùng
Trụng bánh phở
Thái thịt bò
Vắt chanh
Thả hành lá
Nhúng quẩy
Chần tái chín
Hớt bọt nồi xương
Nướng gừng nướng hành
Rang hoa hồi
Thả thanh quế
Thêm thảo quả
Canh lửa liu riu
Hầm xương mười hai tiếng
Gọi tô đặc biệt
Xin thêm bánh
Gọi thêm bát tiết trứng
Xin chén nước béo
Thêm giá trụng
Ngắt húng quế
Tranh luận húng quế hay không
Bỏ tương đen vào phở
Cãi nhau Bắc hay Nam
Xịt tương ớt
Dầm ớt tỏi
Lau đũa lau muỗng
So đũa cho đều
Thổi muỗng nước đầu
Bỏng lưỡi miếng đầu
Vớt cọng hành cuối
Húp cạn tô
Xếp hàng quán gia truyền
Tìm quán vỉa hè
Kéo ghế nhựa
Kê bàn cho khỏi cập kênh
Nướng chả bún chả
Pha nước chấm
Nếm lại nước chấm
Thêm đu đủ xanh
Cuốn gỏi cuốn
Cuốn bánh tráng bị rách
Rán nem
Trở nem cho vàng
Tráng bánh cuốn
Rắc hành phi
Đổ bánh xèo
Nghe bánh xèo kêu xèo
Khọt bánh khọt
Kẹp bánh mì
Phết pate
Thêm trứng ốp la
Hỏi có ăn cay không
Nói ít cay mà vẫn cay
Nấu bún bò Huế
Đập dập cây sả
Khuấy mắm ruốc
Rang me nấu canh chua
Kho cá làng Vũ Đại
Thắng nước màu
Kho quẹt cháy cạnh
Vét cơm cháy
Xới cơm tấm
Nướng sườn bì chả
Chan nước mắm lên cơm
Trộn cao lầu
Trộn mì Quảng
Bẻ bánh đa
Khuấy nồi bún riêu
Gạt gạch cua
Pha mắm tôm
Vắt tắc sủi bọt
Rủ sếp ăn bún đậu
Nấu lẩu mắm
Nhúng rau vào lẩu
Giành miếng cuối
Nhường nhau miếng cuối
Múc chè ba màu
Đồ xôi gấc
Gói xôi lá chuối
Gọi trà đá miễn phí
Xỉa răng ngẫm đời
Hỏi hết bao nhiêu cô ơi
Tranh nhau trả tiền
Mang về một phần
Hẹn mai ăn tiếp
Nêm thêm chút muối vào code
Dậy sớm giành nồi đầu
Quán hết bánh lúc 8 giờ
Bà chủ mắng mới ngon
Gọi tái nạm gầu gân sách
Gọi phở không người lái
Phở gà da giòn
Lòng đỏ trứng trần
Chan nước béo hành trần
Vớt gầu giòn sần sật
Cho thêm quẩy giòn
Quẩy ỉu cũng ăn
Tương ớt văng áo trắng
Áo trắng ngày ăn phở
Húp nước kêu thành tiếng
Đeo kính húp phở mờ sương
Lau kính giữa bát phở
Xì mũi vì ớt
Ớt xanh cay hơn ớt đỏ
Vắt chanh bắn vào mắt
Hạt chanh rơi vào bát
Gắp nhầm miếng gừng
Cắn trúng hạt tiêu
Nhai trúng hoa hồi
Tăm tre thất lạc
Đũa cong hai chiếc hai phía
Ghế nhựa lún xuống vỉa hè
Mèo quán phở xin thịt
Tính tiền thiếu bát quẩy
Quay lại trả tiền quẩy
Bún thang mười hai món
Bún ốc chấm mắm tôm
Khêu ốc bằng gai bưởi
Bún cá rô đồng giòn
Bún mọc nấm hương
Miến lươn xào giòn
Cháo lòng thêm dồi
Cháo sườn quẩy vụn
Xôi xéo mỡ hành
Xôi thịt kho trứng
Hủ tiếu gõ đêm khuya
Nghe tiếng gõ hủ tiếu
Bánh mì chảo xèo xèo
Bánh mì que cay xé
Bánh giò nóng hổi đây
Rao bánh khúc lúc nửa đêm
Bánh bèo chén nhỏ xíu
Bánh bột lọc trong veo
Nem chua rán chấm tương
Nem lụi xoay trên than
Bò kho chấm bánh mì
Bò né né mỡ bắn
Lẩu gà lá é
Lẩu bò nhúng dấm
Cơm gà Hội An
Cơm hến cay chảy nước mắt
Ăn vặt trước bữa chính
No rồi nhưng còn bụng tráng miệng
Caramen thêm cà phê
Tào phớ nước đường gừng
Đánh rơi miếng chả
Quy tắc năm giây cho miếng chả
`),
  'Cà phê': phrases(`
Pha phin
Chờ giọt cà phê
Rang hạt
Khuấy sữa đặc
Đánh bọt
Gặm bánh sừng bò
Tráng phin nước sôi
Nén cà phê trong phin
Đếm giọt phin
Nhìn giọt rơi mà nghĩ
Chờ phin tắc
Gõ nhẹ cho phin chảy
Đục thêm đá
Đập túi đá
Gọi một nâu một đen
Gọi bạc xỉu
Xin thêm sữa
Xin ít ngọt nhiều đá
Đánh trứng làm cà phê trứng
Rắc muối vào cà phê
Thử cà phê cốt dừa
Xay hạt cỡ trung
Xay hạt lúc họp online
Quên tắt mic khi xay
Cân 18 gram
Nén tay đều lực
Canh 25 giây espresso
Shot ra chua quá
Shot ra đắng quá
Chỉnh lại cối xay
Xả vòi hơi
Rót hình trái tim
Trái tim thành củ hành
Rót hình thiên nga
Thiên nga thành con vịt
Ngửi hương hoa nhài
Nếm vị sô-cô-la
Giả vờ nếm ra cam quýt
Cupping như chuyên gia
Húp xì xụp cho đúng bài
Rót V60 vòng tròn
Đợi cà phê nở
Gấp giấy lọc
Ủ cold brew qua đêm
Quên cold brew ba ngày
Nhấn French press
Lắc cà phê đá xay
Ngắm Đà Lạt mờ sương
Hái quả chín ở Cầu Đất
Phơi hạt trên giàn
Ghé Buôn Ma Thuột
Phân biệt Robusta Arabica
Ngồi bệt nhà thờ
Uống cà phê vợt
Ngồi vỉa hè ngắm phố
Chiếm bàn có ổ điện
Xin mật khẩu wifi
Mật khẩu là 88888888
Ngồi bốn tiếng một ly
Gọi thêm cho đỡ ngại
Ly đầu mở mắt
Ly hai mở IDE
Ly ba thấy được bug
Ly bốn nghe được màu
Ly năm gặp Chúa
Run tay gõ nhanh hơn
Nạp caffeine vào máu
Chuyển caffeine thành code
Rửa cái ly từ thứ Hai
Tìm cái ly của mình
Ai uống ly của t
Đổ cà phê lên bàn phím
Lau bàn phím bằng tăm bông
Chấm quẩy vào cà phê
Nhúng bánh quy
Vớt bánh quy bị chìm
Hâm lại ly nguội
Uống ly nguội cho xong
Cai cà phê từ mai
Cai được hai tiếng
Rủ cả team đi cà phê
Họp ngoài quán
Buôn chuyện bên máy pha
Mua hạt mới rang
Hít một hơi túi hạt
Pha thêm mẻ nữa
Phin rơi vào ly
Phin nghẹt, đời cũng nghẹt
Lắc phin cho nhanh
Nước sôi quá tay
Quên bỏ cà phê vào phin
Uống nước nóng cho sáng tạo
Sữa đặc dính tay
Liếm nắp hộp sữa đặc
Khuấy theo chiều kim đồng hồ
Khuấy ngược để quay lại quá khứ
Đá tan hết vị
Uống đá tan vị kỷ niệm
Ống hút giấy mềm oặt
Nhai ống hút giấy
Đọc báo cũ ở quán
Quán bật nhạc Trịnh
Quán bật nhạc remix
Dời bàn vì khói thuốc
Bàn bên bàn chuyện tỷ đô
Nghe lén bàn bên khởi nghiệp
Bàn bên chia tay
Bàn bên quay lại với nhau
Chụp ly cà phê đăng story
Chụp xong nguội mất
Góc sống ảo hết chỗ
Laptop cắm sạc ba tiếng
Chủ quán liếc lần thứ hai
Mua thêm bánh ngọt chuộc lỗi
Đổi quán vì ngại
Barista viết sai tên
Tên trên ly là Tuần
Tuần là ai không biết
Uống hộ Tuần
Tuần tới tìm ly
Bã cà phê khử mùi tủ
Bã cà phê bón cây
Cây tỉnh ngủ mọc nhanh
Bói bã cà phê
Bã báo có bug mới
Decaf là lời nói dối
Lỡ uống decaf cả tuần
Hèn gì buồn ngủ
Espresso đôi cho deadline đơn
Espresso bốn cho hai deadline
Tim đập theo tiếng máy xay
Mắt mở to như ly
Ngủ lúc 4 giờ vì ly 4 giờ
Trà đá đi kèm uống trước
Xin thêm trà đá lần ba
Cà phê muối thêm muối
Cà phê sữa tươi sương sáo
Cà phê chồn giá không chồn
Con chồn đòi bản quyền
Hạt rang cháy cạnh
Mùi rang thơm cả phố
Lọc cà phê bằng khăn giấy
Khăn giấy rách giữa chừng
Nhai luôn bã
Máy pha báo lỗi E05
Khởi động lại máy pha
Máy pha đòi cập nhật firmware
`),
  'Bóng đá': phrases(`
Dẫn bóng
Lừa qua hậu vệ
Sút phạt
Check VAR
Khởi động
Chuyền chọt khe
Tung đồng xu chọn sân
Buộc lại dây giày
Bọc ống đồng
Giao bóng
Bật tường một hai
Chuyền dài vượt tuyến
Tạt cánh đánh đầu
Đánh gót kiểu nghệ sĩ
Xâu kim
Bị xâu kim
Rê qua ba người
Rê rồi mất bóng
Sút xa cầu may
Sút lên khán đài
Sút trúng cột dọc
Sút trúng xà ngang
Bỏ lỡ trước khung thành trống
Đá bồi
Vô lê một chạm
Ngả bàn đèn
Ngả bàn đèn đau lưng
Panenka từ chấm 11 mét
Hít sâu trước quả penalty
Dựng hàng rào
Nằm sau hàng rào
Sút vòng qua hàng rào
Bắt việt vị
Cãi trọng tài
Vẽ màn hình đòi VAR
Kẻ vạch việt vị bằng nách
Nhận thẻ vàng
Kéo áo kín đáo
Xoạc bóng chuẩn
Xoạc trượt cả người
Ngã trong vòng cấm
Lăn thêm ba vòng
Ngồi dậy chạy bình thường
Câu giờ phút 89
Buộc giày câu giờ
Thay người câu giờ
Bù giờ chín phút
Ghi bàn phút 90 cộng 5
Trượt gối ăn mừng
Cởi áo ăn mừng
Chỉ tay lên trời
Ôm cả đội
Ăn mừng hụt vì việt vị
Phản công thần tốc
Đổ bê tông
Dựng xe buýt hai tầng
Pressing tầm cao
Pressing hụt hơi
Tiki-taka trước vòng cấm
Đổi sơ đồ 4-3-3
Vẽ chiến thuật lên bảng
Hét từ đường pitch
Ném chai nước
Nhai kẹo cao su kiểu Sir Alex
Khởi động bên đường biên
Ngồi dự bị cả trận
Vào sân phút 88
Thủ môn lên đá phạt góc
Cản phá xuất thần
Bay người đẩy bóng
Bắt dính bóng
Trượt tay biếu bàn
Phản lưới nhà
Kèm người một kèm một
Bỏ quên tiền đạo
Đá phủi sân cỏ nhân tạo
Chia đội áo và cởi trần
Tìm bóng dưới gầm xe
Đội thua trả nước
Đá luân lưu
Bốc thăm chia bảng
Tính cửa đi tiếp
Đi bão
Gõ xoong đi bão
Thức đêm xem cúp C1
Nâng cúp
Hôn cúp
Chuyển nhượng phút chót
Đàm phán hợp đồng với API
Giữ sạch lưới không bug
Tuýt còi khai cuộc
Bóng xì hơi giữa trận
Bơm lại quả bóng
Kẻ vôi sân lệch
Căng lại lưới gôn
Dựng gôn bằng hai chiếc dép
Dép bay, tính cột dọc
Bóng rơi xuống mương
Vớt bóng dưới mương
Bóng bay vào nhà bác khó tính
Cử người vào xin bóng
Chủ bóng về, hết trận
Chọn đội theo oẳn tù tì
Chọn cuối cùng vẫn vui
Làm thủ môn vì béo
Thủ môn chống nạnh
Hậu vệ chống gậy
Tiền vệ thở bằng tai
Tiền đạo đứng xin bóng
Xin bóng cả trận
Có bóng thì trượt
Trượt rồi xem lại giày
Đổ tại giày mới
Đổ tại mặt sân
Đổ tại trọng tài
Trọng tài thổi theo tâm trạng
Bẻ còi nhẹ nhàng
Rút thẻ vàng nhầm túi
Thẻ đỏ rơi ra trước
Năn nỉ xin lại thẻ
Đá vào tay tính penalty
Tay ở vị trí tự nhiên
Vị trí tự nhiên trên đầu
VAR mất kết nối
VAR xem lại phim khác
Sút penalty lên trời
Bóng đáp xuống sao Hoả
Chạy đà mười bước
Chạy đà vấp cỏ
Đá phạt góc vào hông lưới
Tưởng vào, ăn mừng hụt
Cả xóm hét nhầm
Mạng chậm, hàng xóm hét trước
Biết trước bàn thắng vì hàng xóm
Quảng cáo đúng lúc ghi bàn
Bình luận viên hết hơi
Bình luận viên đọc nhầm tên
Thống kê cầm bóng 80 phần trăm
Cầm bóng 80, thua ba không
HLV chỉ tay loạn xạ
HLV ném áo khoác
HLV nhặt áo khoác lên
Phòng thay đồ có biến
Uống nước giữa hiệp
Cam lát giữa hiệp
Hiệp hai đổi sân, đổi vận
Hiệp phụ chuột rút
Kéo chân chuột rút cho bạn
Kéo hộ chân đối thủ
Đổi áo sau trận
Áo người ta ướt quá
Hát quốc ca nổi da gà
Trống Việt Nam vô địch
`),
  'Đại dương': phrases(`
Lặn tìm ngọc trai
Bắt tay bạch tuộc
Bắt tay tám lần cho đủ
Bạch tuộc gõ tám phím
Bạch tuộc review tám PR
Phun mực rồi chuồn
Lau mực trên bàn phím
Cưỡi cá heo đi làm
Cá heo cười khẩy
Học tiếng cá heo
Nghe cá voi hát
Cá voi hát lạc tông
Cá voi phun nước dập lửa
Đánh răng cho cá mập
Cá mập ăn chay hôm nay
Cá mập cắn cáp quang
Nối lại cáp quang AAG
Thương lượng với cá mập
Hỏi cá mập vị cáp quang
Cua đi ngang qua vấn đề
Đi ngang cho nhanh
Kẹp vấn đề bằng hai càng
Cua lột vỏ chờ cứng
Ốc mượn hồn đổi nhà
Tìm vỏ ốc hai phòng ngủ
Rùa biển về đích
Rùa đi 80 năm chưa xong sprint
Cá hề tìm con
Tìm Nemo trong log
Cá nóc giận phồng má
Chọc cá nóc cho vui
Cá ngựa đực đi đẻ
Chúc mừng bố cá ngựa
Sứa trôi không cần não
Học cách sống của sứa
Sao biển nằm im suy nghĩ
Sao biển mọc lại tay
Lươn điện sạc điện thoại
Cá đuối ngã ngửa vì đuối
Cá ngừ do dự
Cá thu dọn đồ
Cá chim không biết bay
Tôm tít đấm vỡ kính
Tôm búng tay một cái
Hàu khép miệng giữ bí mật
Cạy miệng con hàu
San hô xin đừng dẫm
Trồng lại rạn san hô
Lướt qua rãnh Mariana
Lặn quá sâu quên lý do
Tai ù vì áp suất
Xả áp từ từ kẻo nổ
Kiểm tra bình dưỡng khí
Đèn cá cần câu dụ mồi
Đi theo ánh đèn, là bẫy
Tàu ngầm hé kính tiềm vọng
Tàu ngầm quên đóng cửa
Dò sonar tìm lời giải
Sonar trả về tiếng ục ục
Vớt chai có thư
Thư trong chai: gửi nhầm
Đọc bản đồ hải lưu
Trôi theo dòng hải lưu
Gặp rùa đi nhờ hải lưu
Thuỷ triều lên ngập code
Thuỷ triều rút lộ bug
Bug nào bơi cởi truồng
Vua Thuỷ Tề đòi thuế
Hải mã khoe răng
Chim cánh cụt lạch bạch
Hải cẩu vỗ tay khen
Hải cẩu vỗ tay vì cá
Thả lưới bắt lỗi
Lưới thủng, lỗi bơi ra
Vá lưới dưới trăng
Kraken đang ngủ, nói khẽ
Đánh thức nhầm Kraken
Xin lỗi Kraken
Muối mặn như nước mắt dev
Nước mắt dev tạo ra đại dương
`),
  'Nông trại': phrases(`
Vắt sữa bò
Bò đá đổ xô sữa
Vắt nhầm con bò đực
Xin lỗi con bò đực
Gọi gà về chuồng
Đếm gà thiếu một con
Cáo khai đã ăn no
Nhặt trứng còn ấm
Gà mái cục tác báo cáo
Gà trống gáy sai giờ
Cho lợn ăn cám
Lợn chê cám công nghiệp
Tắm cho lợn
Lợn lăn bùn ngay sau tắm
Lợn béo hơn backlog
Dắt trâu ra đồng
Trâu không chịu quay về
Thổi sáo trên lưng trâu
Ngã khỏi lưng trâu
Cày xong thửa ruộng code
Cày sâu cuốc bẫm
Gieo hạt chờ mưa
Mưa to trôi hết hạt
Cấy lúa đi lùi
Cấy lệch hàng, linter kêu
Nhổ cỏ tận gốc
Cỏ mọc nhanh hơn feature
Bù nhìn canh repo
Chim đậu lên bù nhìn
Bù nhìn xin nghỉ phép
Gặt lúa đúng vụ
Tuốt lúa ra hạt test
Phơi thóc ngoài sân
Gà ăn trộm thóc
Đuổi gà bằng chổi
Xay lúa giã gạo
Sàng gạo nhặt sạn
Nhặt sạn trong code
Ủ phân đúng quy trình
Bón phân cho dự án
Dự án thơm mùi phân
Đào ao thả cá
Tát ao bắt cá
Cá quẫy bùn đầy mặt
Tưới rau lúc sáng sớm
Bắt sâu trên lá cải
Sâu là bug bản gốc
Thả vịt đi bắt bug
Vịt đi thành hàng dọc
Vịt con lạc mẹ
Con ngỗng đuổi khách
Ngỗng là tường lửa tốt nhất
Dê leo lên mái nhà
Dê ăn mất tài liệu
Cừu xếp hàng cắt lông
Cừu trọc run cầm cập
Ngựa đòi tăng cỏ
Lừa ưa nặng, server cũng vậy
Máy cày không nổ
Đạp máy cày nổ rồi
Lái máy cày qua thảm hoa
Sửa hàng rào thủng
Hàng rào thủng, bò sang nhà bên
Xin lại bò nhà bên
Nhà bên đòi tiền rau
Đổi ba con gà lấy một API
Họp hợp tác xã
Bình bầu xã viên xuất sắc
Con bò được bầu
Mang nông sản ra chợ
Giải cứu dưa hấu
Giải cứu cả thanh long
Được mùa mất giá
Mất mùa được bug
Ngửi mùi rơm mới
Nằm trên đống rơm nhìn trời
Tìm kim trong đống rơm
Tìm thấy kim, mất ngón tay
Kho thóc chuột làm tổ
Thuê mèo canh kho thóc
`),
  'Chó': phrases(`
Vẫy đuôi chờ lệnh
Vẫy đuôi đổ ly nước
Nhặt bóng mang về
Mang bóng về không chịu nhả
Giả vờ ném bóng
Bị lừa lần thứ mười
Đào hố giấu xương
Quên chỗ giấu xương
Đào cả vườn tìm xương
Gặm dép của chủ
Gặm đúng chiếc dép mới
Mặt vô tội cạnh dép nát
Đổ tại con mèo
Sủa người giao hàng
Shipper giờ thành bạn
Sủa cái lá rơi
Bảo vệ nhà khỏi máy hút bụi
Sủa vào hư không
Gâu một tiếng cho CI
Ngửi từng dòng code
Đánh hơi ra bug
Lần theo dấu bug
Bug trốn sau gốc cây
Đánh dấu lãnh thổ lên repo
Tè vào cột đèn log
Kéo dây dắt chủ đi dạo
Chủ dắt hay chó dắt
Nghe chữ đi chơi dựng tai
Nghe chữ đi tắm cụp tai
Trốn tắm dưới gầm giường
Rũ nước ướt cả nhà
Lăn trên cỏ sau khi tắm
Mắt long lanh xin ăn
Ngồi cạnh bàn ăn thôi miên
Nuốt miếng thịt không nhai
Bắt tay lấy bánh
Giả chết lấy bánh
Giả chết còn vẫy đuôi
Nghiêng đầu không hiểu
Nghiêng đầu sang bên kia
Hiểu rồi, hiểu là đi ăn
Husky cãi lại chủ
Husky hú theo xe cứu thương
Husky phá xong sofa
Corgi chạy bằng chân ngắn
Corgi lắc mông deploy
Corgi kẹt ở bậc thềm
Poodle đi làm tóc
Chihuahua rung vì tức
Chihuahua gầm với voi
Golden thân với cả trộm
Dẫn trộm đi xem nhà
Phú Quốc xoáy lưng oai phong
Chó cỏ là vô địch
Pug thở như máy hút bụi
Chó chăn cừu dồn ticket
Lùa ticket vào chuồng
Thè lưỡi tản nhiệt
Tản nhiệt bằng lưỡi
Đợi chủ ở cửa từ 5 giờ
Chủ đi đổ rác như đi mười năm
Mừng quýnh đâm vào cửa
Chạy vòng tròn vì vui
Đuổi theo xe máy
Đuổi kịp rồi làm gì
Đuổi theo cái đuôi
Hôm nay là ngoan nhất
Ai là bé ngoan
T là bé ngoan
Được xoa bụng
Chân đạp khi gãi đúng chỗ
Gãi thêm chút nữa
Ngủ mơ chạy bốn chân
Sủa trong mơ
Ngáy to hơn chủ
Chiếm nửa cái giường
Chủ nằm mép giường
Xin lỗi bằng cách liếm mặt
Bạn thân nhất của dev
Mang gậy to không lọt cửa
`),
  'Game': phrases(`
Bấm Start
Bỏ qua phần hướng dẫn
Quay lại đọc hướng dẫn
Tạo nhân vật ba tiếng
Che mặt nhân vật bằng mũ
Chọn độ khó dễ
Độ khó dễ vẫn chết
Chết vì rơi vực
Rơi vực lần thứ chín
Hồi sinh ở checkpoint xa
Quên save game
Autosave đúng lúc sắp chết
Cày level 99
Cày đêm lấy kinh nghiệm
Đánh slime kiếm tiền
Nhặt đồ rác đầy túi
Túi đầy, bỏ lại cái cúp
Tích bình máu không dùng
Hết game còn 99 bình máu
Để dành cho trùm cuối
Trùm cuối chết, chưa kịp dùng
Trùm có ba thanh máu
Thanh máu thứ tư hiện ra
Học đường đánh của trùm
Lăn né đúng khung hình
Lăn né vào đòn đánh
Đỡ đòn hoàn hảo một lần
Bấm loạn vẫn ra combo
Combo đứt vì hắt hơi
Hadouken vào bug
Đập thùng tìm tim
Đập chậu nhà người khác
Mở rương gặp quái
Rương trống có tâm trạng
Quay gacha lần cuối
Lần cuối của lần cuối
Ra nhân vật trùng
Trượt 50/50
Nạp lần đầu nhân đôi
Bán acc trả nợ gacha
Nhận nhiệm vụ nhặt nấm
Hộ tống NPC đi chậm
NPC đứng chặn cửa
NPC lặp lại một câu
Đẩy NPC vào góc
Tìm lối đi bí mật
Tường nào cũng thử đánh
Đi lạc trong bản đồ
Bản đồ mở 3 phần trăm
Câu cá thay vì cứu thế giới
Thế giới chờ được mà
Trồng cà chua trong game
Xây nhà đất qua đêm đầu
Đào thẳng xuống dưới
Dưới là dung nham
Mất hết kim cương
Creeper đứng sau lưng
Xếp gạch chờ thanh dài
Thanh dài không bao giờ tới
Pacman gặp cua gắt
Mario nhầm lâu đài
Công chúa ở lâu đài khác
Cầu đồng đội biết chơi
Đồng đội AFK pha trà
Rừng không gank
Đổ tại rừng
Đẩy trụ một mình
Cướp Baron bằng niềm tin
Trộm được rồng, chết vẫn cười
Penta bị cướp mạng cuối
Đầu hàng phút 15
Lag 999 ping
Dịch chuyển vì lag
Tắt màn hình khi mẹ vào
Mẹ sờ thấy máy nóng
Game online không pause được mẹ ơi
Thắng ván này rồi ngủ
Thua nên chơi thêm ván
Trời sáng, còn hạng Đồng
Speedrun phần credit
Hết phim còn cảnh ẩn
`),
  'Âm nhạc': phrases(`
Lên dây đàn
Dây đàn đứt đúng đoạn solo
Lên dây quá tay
Bấm hợp âm F đau tay
Bỏ hợp âm F khỏi bài
Chuyển tông lên nửa cung
Tông này của ca sĩ khác
Quạt chả bốn phách
Gảy bài Hà Nội mùa thu
Gảy đúng một đoạn intro
Biết mỗi intro thôi
Chọn mic có pin
Mic hú inh tai
A lô một hai ba
Một hai ba bốn thử mic
Thử mic lâu hơn buổi diễn
Hát karaoke chấm 100 điểm
Máy karaoke nịnh khách
Giành mic từ chú say
Chú say hát bài thứ mười
Chọn bài khó để ngầu
Tới điệp khúc thì vỡ giọng
Hát bè nhầm sang bài khác
Rap nhanh nuốt chữ
Gieo vần cho regex
Vần đôi với chữ JSON
Beat drop hụt chân
Đánh trống theo tim
Trống lệch nửa nhịp
Đổ tại metronome
Metronome đổ tại trống
Bass có ai nghe không
Tay bass buồn trong góc
Bật bass cho hàng xóm nghe
Hàng xóm gõ tường đúng nhịp
Piano mổ cò một ngón
Chopin quay mặt đi
Mozart hỏi cái gì đây
Beethoven may không phải nghe
Dạo sonata dưới trăng
Kéo violin như mèo kêu
Mèo gửi đơn kiện violin
Thổi sáo ra gió
Thổi kèn đỏ mặt
Kéo đàn nhị giữa chợ
Gõ phách ca trù
Gõ song loan cải lương
Xuống câu vọng cổ
Vọng cổ dài hơn build
Vỗ tay khi xuống xề
Hát quan họ người ở đừng về
Lý cây bông bốn khúc
Hoà âm phối khí lại
Autotune cho đỡ chênh
Autotune cũng chịu thua
Thu âm lần thứ ba mươi
Bản đầu tiên hay nhất
Lỡ xoá bản đầu tiên
Mix nhạc tới sáng
Master bằng loa điện thoại
Đăng bài hát ba lượt nghe
Hai lượt là của mẹ
Album flop nhẹ
Cầu cho lọt top trending
Bolero lúc hoàng hôn
Nghe nhạc buồn cho đủ bộ
Nhạc chờ tổng đài
Nghe nhạc chờ thuộc lời
Nhạc chuông Nokia sống lại
Playlist tập trung toàn EDM
Quẩy ghế văn phòng
Tai nghe hết pin giữa bài
Tai nghe mất một bên
Nghe stereo bằng một tai
Tháo tai nghe, loa đang bật
Cả văn phòng nghe chung
Bis thêm một bài
Khán giả là cái quạt
Cúi chào khán giả
Hạ màn, dọn dây
`),
  'Công trường': phrases(`
Trộn hồ
Xây gạch thẳng hàng
Gạch lệch, gọi là nghệ thuật
Căng dây dọi
Dây dọi chỉ lên trời
Đọc bản vẽ ngược
Bản vẽ đúng, nhà ngược
Đào móng
Đào trúng ống nước
Vòi phun miễn phí
Đào trúng cổ vật
Cổ vật là cái dép
Đổ bê tông cho kiến trúc
Bê tông khô mất dấu tay
Con mèo đi qua bê tông ướt
Giữ dấu chân mèo làm kỷ niệm
Đóng đinh trúng ngón
Ngón tay to gấp đôi
Đổi tay cầm búa
Mượn búa không trả
Tìm cờ lê số 10
Cờ lê số 10 luôn mất
Khoan tường 7 giờ sáng Chủ nhật
Hàng xóm khoan đáp trả
Bắn vít xiên
Vít thừa ba con
Nhà đứng vững, vít thừa
Đo hai lần cắt một lần
Cắt hai lần vẫn ngắn
Thước dây cắn tay
Leo giàn giáo
Xuống giàn giáo vì quên búa
Leo lại vì quên đinh
Đội mũ bảo hộ
Mũ bảo hộ đựng xoài
Nghỉ trưa trên bao xi măng
Ngủ dưới bóng cần cẩu
Cần cẩu gắp nhầm xe máy
Trả xe máy về chỗ
Lái máy xúc bằng cảm giác
Máy xúc múc cả hàng rào
Xe lu cán phẳng bug
Trải nhựa rồi đào lên
Đào đường lấp đường
Đào lại vì quên ống
Chuyển gạch dây chuyền
Rơi một viên, chân nhảy
Sơn lớp lót
Sơn xong ngồi lên
In hình mông trên tường
Biển sơn ướt, vẫn sờ thử
Sơn thật sự ướt
Chủ nhà đổi ý
Dời cái nhà sang trái chút
Dời nhà ba phân
Thêm một tầng cho vui
Xin phép xây sau khi xây
Thầu phụ của thầu phụ
Tiến độ chậm vì mưa
Trời nắng vẫn chậm
Uống trà đá họp công trường
Thợ cả phán: tạm ổn
Tạm ổn là ổn vĩnh viễn
Kê gạch cho khỏi nghiêng
Tháp Pisa cũng nghiêng mà
Thu vé tham quan nhà nghiêng
Chống dột bằng xô
Xô đầy, thay chậu
Lợp mái tôn
Mưa tôn nghe như trống
Đi dây điện bảy màu
Dây nào cũng màu đỏ
Cắt dây đỏ hay xanh
Công tắc bật đèn nhà bên
Lắp cửa mở ngược
Nghiệm thu bằng mắt nhắm
Bàn giao thiếu cầu thang
Leo cửa sổ tạm nhé
Cắt băng khánh thành
Bảo hành tới hết con hẻm
`),
  'Đi phượt': phrases(`
Xếp ba lô
Ba lô nặng hơn người
Bỏ bớt cái nồi
Mang lại cái nồi
Đổ đầy bình xăng
Xăng cạn giữa đèo
Mua xăng chai ven đường
Vá xăm lúc nửa đêm
Đinh ở đâu ra nhiều thế
Tiệm vá xe cách 50 mét
Nghi ngờ tiệm vá xe
Thay bugi cho nhạy
Bugi là bug cộng i
Xe chết máy đầu dốc
Thả dốc không cần xăng
Phanh cháy khét lẹt
Đổ đèo Hải Vân
Leo Mã Pì Lèng
Ngó xuống vực, rụt lại
Uống cà phê bên vực
Săn mây Tà Xùa
Mây đi vắng hôm nay
Chờ mây từ 4 giờ sáng
Mây tới lúc đã về
Lội suối dắt xe
Suối trôi mất dép
Bùn ngập nửa bánh
Đẩy xe khỏi vũng lầy
Bùn bắn người đẩy
Hỏi đường gặp người cũng lạc
Đi thẳng tới khi hết thẳng
Bản đồ hết sóng
Bản đồ giấy cầm ngược
Lạc nhưng cảnh đẹp
Lạc thêm chút cho đẹp
Bị chó bản rượt
Chào bà con dân bản
Uống rượu ngô với trưởng bản
Quên hết phần sau rượu ngô
Ăn thắng cố thử gan
Mua mận Mộc Châu
Ăn hết mận dọc đường
Ngủ homestay nghe dế
Dế gáy to hơn bạn cùng phòng
Cắm trại bên hồ
Lều mua thiếu cọc
Buộc lều vào xe
Gió thổi lều bay
Nhóm lửa bằng củi ướt
Khói nhiều hơn lửa
Nướng ngô bên lửa
Ngô cháy đen vẫn ngon
Muỗi rừng to như chuồn chuồn
Vắt chui vào tất
Rắc muối vào con vắt
Tắm suối lạnh hét to
Leo Fansipan bằng chân
Đi cáp treo cho lành
Bậc thang số 600
Còn bao xa nữa anh ơi
Sắp tới rồi, còn 5 cây
Năm cây của người bản
Chụp ảnh cột mốc
Xếp hàng ở cột mốc
Chạm mốc số 0
Mặc áo mưa bộ 10k
Áo mưa rách ở đũng
Khô mỗi cái mũ
Hong tất bên bếp
Tất chín trước ngô
Đi xe hàng dọc bám nhau
Lạc mất người cuối đoàn
Quay lại tìm người cuối
Người cuối đang ăn phở
Ê mông sau 300 cây
Đứng lái cho đỡ ê
Về tới nhà lại muốn đi
Giặt bùn ba nước
Đăng ảnh giữ liêm sỉ
Hẹn chuyến sau huỷ kèo
`),
  'Phim ảnh': phrases(`
Máy quay đâu, diễn
Cảnh một, đúp một
Cảnh một, đúp bốn mươi
Cắt! Làm lại
Diễn viên quên thoại
Ứng biến thoại sai phim
Đạo diễn ngồi thở dài
Đạo diễn đòi mưa thật
Mưa thật thì hết phim
Phun mưa giả bằng vòi tưới
Khóc bằng thuốc nhỏ mắt
Nhỏ nhầm nước mắm
Khóc rất thật
Hoá trang già đi 40 tuổi
Không cần hoá trang luôn
Đóng thế cho code
Diễn viên quần chúng số 7
Chết ở phút thứ hai
Sống lại ở phần hai
Phần hai dở hơn phần một
Phần bảy vẫn ra rạp
Cháy nổ không ngoảnh lại
Ngoảnh lại vì nóng
Bom còn một giây
Cắt dây lúc 00:01
Xe đuổi nhau qua chợ
Lật sạp hoa quả
Cô bán hoa quả bắt đền
Trượt dưới gầm container
Nhảy khỏi trực thăng
Tính tiền bảo hiểm trực thăng
Kẻ ác kể hết kế hoạch
Anh hùng đợi kẻ ác nói xong
Đánh nhau từng thằng một
Đàn em xếp hàng ăn đòn
Bay trên ngọn tre
Dây cáp lộ trong khung hình
Xoá dây cáp bằng Photoshop
Rơi vực gặp bí kíp
Luyện bí kíp ngược
Tẩu hoả nhập ma nhẹ
Mất trí nhớ tập 15
Nhớ lại tập 40
Hoá ra là anh em ruột
Bà mẹ chồng ném phong bì
Cầm phong bì đếm cẩn thận
Tổng tài đứng dưới mưa
Tổng tài quên ô
Slow motion ba phút
Tua nhanh slow motion
Quay cận mặt suy tư
Nhạc buồn nổi lên
Quả bóng bay màu đỏ
Biểu tượng gì đó sâu sắc
Phim nghệ thuật, không ai hiểu
Gật gù như nhà phê bình
Cho phim ba sao rưỡi
Mua bỏng ngô vị phô mai
Bỏng hết trước khi phim bắt đầu
Quảng cáo dài hơn phim
Ngồi ghế I bị che đầu
Đầu người trước rất to
Ai đó bật đèn điện thoại
Ai đó kể trước cái kết
Bịt tai tránh spoil
Khóc vì phim hoạt hình
Đổ tại bụi trong rạp
Ngồi đợi cảnh sau credit
Đợi mười phút được ba giây
Phụ đề lệch ba giây
Phụ đề dịch bằng niềm tin
Thuyết minh một giọng cho cả phim
Dựng phim lúc nửa đêm
Mất file cảnh cuối
Quay lại cảnh cuối, tóc khác
Khán giả không để ý đâu
Khán giả để ý thật
Đi thảm đỏ vấp thảm
Tượng vàng về tay người khác
Vỗ tay tươi cười đau lòng
`),
  'Khủng long': phrases(`
Ấp trứng khủng long
Trứng nở ra con gà
Gà là khủng long thu nhỏ
Nói chuyện với T-Rex
T-Rex không với tới phím Enter
T-Rex dọn giường không nổi
T-Rex xin cái que gãi lưng
Bắt tay T-Rex cúi xuống
T-Rex ghét chống đẩy
Đứng im, nó không thấy
Nó thấy đấy, chạy đi
Chạy khỏi kỷ Jura
Đào hoá thạch
Hoá thạch viết bằng COBOL
Hoá thạch vẫn chạy production
Phủi bụi 65 triệu năm
Dùng cọ quét từng đốt xương
Ghép xương thừa một khúc
Khúc thừa cho vào kho
Lắp nhầm đầu vào đuôi
Bảo tàng khen sáng tạo
Đo dấu chân ngoài sân
Dấu chân to bằng ao
Tắm trong dấu chân
Cho cổ dài ăn lá
Cổ dài đau cổ
Khăn quàng 12 mét
Nuốt miếng lá mất nửa tiếng
Tin nhắn tới não mất 3 phút
Não bằng quả óc chó
Quả óc chó xử lý song song
Ba sừng húc nhầm cây
Mài sừng ở gốc cây
Bọc thép ngủ trưa
Gọi bọc thép dậy từ xa
Raptor mở được cửa
Raptor biết bắt tay nhau
Raptor săn theo mô hình agile
Raptor họp daily trước khi săn
Dực long đáp trên cột điện
Dực long giao hàng nhanh
Đi nhờ dực long tới công ty
Kiểm tra hàng rào điện
Ai tắt hàng rào điện
Cốc nước rung vòng tròn
Tiếng chân thình thịch
Thở nhẹ sau cái cây
Cái cây là chân nó
Chích muỗi trong hổ phách
Tách ADN từ hổ phách
ADN thiếu, vá bằng ếch
Ếch gây ra bug
Sự sống luôn tìm ra lối
Bug cũng luôn tìm ra lối
Mở công viên khai trương
Hoàn vé vì sự cố nhỏ
Sự cố nhỏ cao sáu mét
Ngắm thiên thạch bay tới
Thiên thạch đẹp quá
Ước với thiên thạch
Điều ước phản tác dụng
Gọi bảo hiểm thiên thạch
Tuyệt chủng đúng thời hạn
Dời ngày tuyệt chủng
Khủng long vote dời deadline
Núi lửa ợ hơi
Nướng thịt trên dung nham
Thịt chín trong nửa giây
Mất luôn cái xiên
Kỷ Băng Hà tắt điều hoà
Voi ma mút đi cắt tóc
Sóc đuổi theo quả sồi
Quả sồi làm nứt lục địa
Lục địa trôi 2 cm một năm
Nhanh hơn tiến độ dự án
Người tiền sử phát minh bánh xe
Bánh xe vuông bản beta
Phát minh lại bánh xe
Vẽ backlog lên vách hang
Gầm một tiếng cho oai
`),
  'Cổ tích': phrases(`
Ngày xửa ngày xưa
Xưa quá quên mất
Mài đũa phép
Đũa phép hết pin
Vẩy đũa ra khoai tây
Bà tiên bận họp
Bụt hỏi vì sao con khóc
Con khóc vì merge conflict
Bụt cũng khóc
Bụt bảo thử rebase xem
Nhặt thóc với đỗ
Nhờ chim sẻ nhặt hộ
Chim sẻ ăn hết thóc
Chôn xương cá bống
Bống bống bang bang
Cho bống ăn cơm vàng
Thử giày thuỷ tinh
Giày size 36 không vừa
Lọ Lem về trước 12 giờ
Bí ngô hết hạn thuê
Xe bí ngô đỗ sai chỗ
Hoàng tử quên số điện thoại
Hôn con ếch
Ếch vẫn là ếch
Hôn nhầm con cóc
Cóc kiện ông trời
Công chúa ngủ trăm năm
Bấm hoãn báo thức trăm năm
Gọi công chúa dậy họp
Bảy chú lùn chia ca
Chú lùn thứ tám ở đâu
Gương kia ngự ở trên tường
Gương bảo hỏi Google
Táo độc có tem kiểm định
Rửa táo cho chắc
Thả tóc xuống cho leo
Tóc rụng, hoàng tử rơi
Dầu gội cho tóc 20 mét
Người đẹp dạy quái thú code
Quái thú review rất hiền
Ấm trà biết nói chuyện
Ba chú heo xây nhà
Nhà rơm deploy nhanh nhất
Sói thổi sập staging
Nhà gạch có unit test
Khăn đỏ đi nhầm rừng
Sao bà có răng to thế
Bà mới đi niềng
Mũi Pinocchio dài theo estimate
Estimate hai ngày, mũi hai mét
Jack trồng cây đậu
Đậu mọc tới tầng cloud
Khổng lồ trên cloud tính phí
Ngỗng đẻ trứng vàng
Trứng vàng rớt giá
Vừng ơi mở cửa
Quên mật khẩu hang động
Vừng ơi, mè ơi, đậu ơi
Đèn thần hết ba điều ước
Ước thêm điều ước, bị chặn
Thần đèn xin nghỉ trưa
Thảm bay hết hạn đăng kiểm
Thạch Sanh bật nắp nồi cơm
Nồi cơm Thạch Sanh autoscale
Lý Thông nhận công
Lý Thông ghi tên vào commit
Chằn tinh đòi quyền lợi
Gióng ăn hết nồi cơm
Gióng nhổ tre đánh bug
Ngựa sắt hết xăng
Sơn Tinh dâng núi
Thuỷ Tinh dâng nước
Voi chín ngà tìm ở đâu
Gà chín cựa hàng tiền đạo
Rùa vàng đòi lại kiếm
Trả kiếm nhận biên lai
Nỏ thần bị lộ mã nguồn
Lông ngỗng rắc theo đường
Kỳ lân đi gara sừng
Kỳ lân gọi vốn vòng A
Sống hạnh phúc mãi mãi
Mãi mãi có SLA 99.9
`),
  'Cướp biển': phrases(`
Giương buồm
Kéo neo
Neo mắc vào san hô
Gió đứng, chèo tay
Lau boong tàu
Boong bẩn lại vì con vẹt
Vẹt nhắc lại mật khẩu
Vẹt chửi thuyền trưởng
Dạy vẹt nói staging
Vẹt đọc to file .env
Đổi băng mắt sang bên kia
Quên mắt nào hỏng
Đeo hai băng mắt, tối thui
Chân gỗ bị mọt
Đánh vecni chân gỗ
Móc sắt gãi lưng
Đừng gãi mũi bằng móc sắt
Bản đồ kho báu rách góc
Góc rách là góc có dấu X
Dấu X ở giữa biển
Đào mười bước về hướng Đông
Bước chân ngắn nên lệch
Đào trúng ống nước đảo
Mở rương kho báu
Trong rương có rương nhỏ
Trong rương nhỏ có giấy nợ
Đếm đồng vàng
Đồng vàng bằng sô-cô-la
Chia vàng cãi nhau
Thuyền trưởng lấy 90 phần trăm
Nổi loạn trên tàu
Nổi loạn hoãn vì tới bữa
Đi trên tấm ván
Tấm ván dài quá, đi mỏi
Nhảy xuống, nước tới gối
Bắn đại bác
Đại bác bắn lùi
Đạn rơi trúng tàu mình
Bịt lỗ thủng bằng bánh mì
Bánh mì khô chống đạn
Tát nước nhanh hơn nước vào
Tàu chìm từ từ thôi
Tàu ma đi ngang chào
Chào lại cho lịch sự
Trao đổi thuyền viên với tàu ma
Hải quân kìa, giấu rượu
Uống luôn cho khỏi giấu
Rượu rum hết lúc nào
Say sóng hay say rum
Hát bài ca biển cả
Hát to doạ cá
Leo cột buồm ngó đất liền
Đất liền là con cá voi
Cắm cờ lên con cá voi
Cá voi lặn mất cờ
Ống nhòm cầm ngược
Địch xa lắm, yên tâm
Địch ngay trước mặt
Cờ đầu lâu giặt bị co
Đầu lâu trông dễ thương
Tàu nào cũng đòi chụp ảnh
La bàn chỉ vào bụng
La bàn chỉ hướng quán ăn
Bão tới, buộc chặt mọi thứ
Buộc quên thuyền trưởng
Vớt thuyền trưởng lên
Lương thực còn mỗi cam
Ăn cam chống bệnh scorbut
Chuột tàu có hợp đồng
Chuột nhảy tàu, dấu hiệu xấu
Lái theo sao đêm
Sao đó là máy bay
Đảo hoang có wifi
Bị bỏ lại đảo cùng quả bóng
Kết bạn với quả bóng
Viết chữ HELP bằng dừa
Máy bay thả thêm dừa
Cướp repo trên biển
Bản lậu không phải bản này
Arrr là một kiểu dữ liệu
`),
  'Phòng gym': phrases(`
Khởi động khớp cổ tay
Gập bụng một cái
Nghỉ sau một cái gập
Tính nghỉ là bài tập
Đẩy tạ mười cân
Tạ đẩy lại
Kẹt dưới thanh tạ
Gọi nhỏ xin cứu
Người cứu đeo tai nghe
Thả tạ rầm cho oai
Thả trúng chân mình
Soi gương ba phút
Gồng cho gương xem
Gồng quên thở
Mua đồ tập đủ bộ
Đồ tập để mặc ngủ
Đăng ký thẻ một năm
Tới tập hai buổi
Mỗi buổi giá ba triệu
Đi gym tắm nước nóng
Đi gym để cân thử
Cân hỏng rồi, chắc chắn
Cởi giày cân lại
Cởi luôn đồng hồ
Nín thở lúc cân
Chạy bộ trên máy
Chạy mãi vẫn ở đây
Máy chạy nhanh quá, bay
Đứng dậy như chưa có gì
Hôm nay tập chân
Bỏ buổi tập chân
Ngày mai tập chân, hứa
Sau buổi chân bò lên cầu thang
Đi ngang như cua vì đau
Đau cơ là tốt
Tốt quá không ngồi được
Plank ba mươi giây dài thế kỷ
Đồng hồ chạy chậm khi plank
Đếm rep ăn gian
Tám, chín, chín, chín, mười
PT bảo thêm một cái
PT nói thêm một cái lần năm
Trốn PT sau máy kéo
PT ở khắp nơi
Lắc bình protein
Protein vón cục
Uống protein vị vali
Ăn ức gà bữa thứ 40
Gà cũng chán t
Ăn salad nhìn phở
Phở nhìn lại
Ngày xả thành tuần xả
Tuần xả thành lối sống
Đếm calo quên calo trà sữa
Trà sữa ít đường là healthy
Yoga tư thế em bé
Ngủ quên tư thế em bé
Yoga tư thế cây đổ
Vặn người nghe tiếng rắc
Rắc là tiếng của cơ
Rắc là tiếng của quần
Quần rách khi squat
Squat cuối cùng của quần
Đấm bao cát tên bug
Bao cát đấm lại
Boxing với deadline
Hiệp ba thua điểm
Nhảy dây vấp chân
Nhảy dây không cần dây
Zumba lệch cả hàng
Cả phòng qua trái, t qua phải
Lau máy sau khi tập
Lau máy mệt hơn tập
Chụp ảnh check-in rồi về
Mồ hôi bằng bình xịt
Bắp tay tăng một milimet
Đo lại bằng thước khác
Khoẻ để đóng nắp hũ
Hũ dưa vẫn không mở được
Mai bắt đầu lại, thứ Hai nhé
`),
  'Trường học': phrases(`
Đánh trống vào lớp
Đi trễ hai phút
Trèo tường gặp giám thị
Chào thầy giám thị ạ
Quên khăn quàng ở nhà
Mượn khăn quàng lớp bên
Soát bài đầu giờ
Kiểm tra miệng, cúi đầu
Cô lật sổ gọi tên
Cô dò từ dưới lên
Tim ngừng khi cô dừng tay
Cô gọi bạn bên cạnh
Thở phào quá sớm
Lấy giấy ra làm kiểm tra
Xin tờ giấy đôi
Cả lớp xin một bạn
Bút hết mực giữa bài
Vẩy bút trúng áo bạn
Tẩy bằng bút xoá kéo
Tính lại ra số lẻ
Đáp án lẻ là sai rồi
Sửa cho ra số đẹp
Liếc bài bạn học giỏi
Bạn giỏi che bằng tay
Giám thị đứng sau lưng
Nhìn lên trần tìm lời giải
Trần nhà không có đáp án
Còn năm phút, chép nhanh
Chữ bay như bướm
Nộp bài quên ghi tên
Dò đáp án sau khi thi
Ai cũng ra câu khác
Đừng dò nữa, đau tim
Điểm về, giấu dưới cặp
Ký tên hộ phụ huynh
Chữ ký phụ huynh hơi run
Họp phụ huynh tối nay
Mẹ đi họp phụ huynh về
Yên lặng bất thường
Viết bản kiểm điểm
Copy bản kiểm điểm năm ngoái
Phân tích nhân vật chí phèo
Tác giả muốn nói lên điều gì
Tác giả cũng không nghĩ tới
Rèm cửa màu xanh vì buồn
Chứng minh hai tam giác bằng nhau
Nhìn là thấy bằng nhau
Theo giả thiết suy ra điều đó
Ta có điều phải chứng minh
Kẻ thêm đường phụ
Kẻ kín hình không thấy gì
Cân bằng phương trình hoá học
Đổ nhầm ống nghiệm
Khói màu tím là tốt hay xấu
Mổ ếch, ếch nhìn
Thả ếch ra sân trường
Đọc tiếng Anh bằng tiếng Việt
I am fine thank you and you
Trực nhật quên giặt giẻ
Bụi phấn rơi trên tóc thầy
Ném phấn trúng bàn cuối
Bàn cuối là thánh địa
Ăn vụng trong giờ
Mùi xoài lan khắp lớp
Cả lớp nuốt nước bọt
Mua bánh tráng cổng trường
Trống ra chơi giải cứu
Đá cầu sân trường
Đuổi bắt quanh cột cờ
Ngủ gật có kỹ thuật
Kê sách ngủ giờ Sử
Mơ thấy Ngô Quyền
Học thuộc lòng năm phút trước
Ôn đề cương 80 trang
Khoanh trọng tâm: tất cả
Trọng tâm không vào đề
Đồ án làm đêm cuối
Nhóm năm người, một người làm
Tên cả năm vẫn trên bìa
Slide 40 chữ một dòng
Bảo vệ đồ án run chân
Hội đồng hỏi câu trong slide
Ném mũ tốt nghiệp
Mũ rơi trúng hiệu trưởng
`),
  'Nhậu': phrases(`
Khui bia
Khui bằng thìa cho nghệ
Nắp bia bay vào mắt
Rót nghiêng ly bớt bọt
Bọt nhiều hơn bia
Thêm đá cho nhanh lên cồn
Đá tan, bia nhạt như dev
Một hai ba dzô
Hai ba dzô, hai ba uống
Dzô nhỏ thôi hàng xóm ngủ
Trăm phần trăm
Năm mươi phần trăm thôi
Đổ bớt vào chậu cây
Chậu cây say rồi
Hôm nay uống một lon
Lon một trăm lít
Rang lạc
Lạc cháy bên trong
Đếm lạc chia đều
Gắp lạc bằng đũa khi say
Bài kiểm tra: gắp lạc
Trượt bài kiểm tra gắp lạc
Nướng mực trên cồn
Mực cong, đời cũng cong
Chấm muối tiêu chanh
Gà nướng còn hồng bên trong
Gặm chân gà sả tắc
Chân gà sả ớt văng mắt
Đậu phụ tẩm hành
Dồi chó xin kiếu nhé
Chọn mồi trước chọn bạn
Mồi hết, bia còn
Bia hết, mồi còn
Gọi thêm để cân bằng
Cân bằng tới lon 12
Kể lại chuyện đã kể
Kể lần ba vẫn cười
Kể chuyện ngày xưa anh
Ngày xưa anh cũng ghê lắm
Ôm vai nói lời thật lòng
Anh quý chú nhất ở đây
Nói câu đó với cả bàn
Giải quyết nợ công thế giới
Bàn chuyện bóng đá đập bàn
Huấn luyện viên bàn nhậu
Startup sinh ra lúc 11 giờ
Startup chết lúc tỉnh rượu
Nhắn tin cho người yêu cũ
Bạn tốt giật điện thoại
Bạn xấu bấm gửi hộ
Sáng dậy đọc tin đã gửi
Muốn dọn sang nước khác
Vợ gọi cuộc thứ nhất
Vợ gọi cuộc thứ bảy
Mọi người ơi im lặng chút
Anh đang họp em ạ
Dzô vang lên giữa cuộc gọi
Tối nay ngủ sofa
Sofa quen lưng rồi
Gọi xe công nghệ về
Uống rồi thì không lái
Để xe lại quán, về bằng app
Chỉ đường bác tài sai nhà
Tra chìa vào nhà hàng xóm
Hàng xóm mở cửa
Uống nước chanh giải rượu
Cháo hành buổi sáng
Thề không uống nữa
Thề có hiệu lực tới chiều
Chiều có kèo bia hơi
Bia hơi Hà Nội hai ly
Ngồi góc Tạ Hiện
Ghế nhựa dính mông
Giành trả tiền kịch liệt
Giành giả vờ thôi nhé
Người giành thật đi vệ sinh
Tính tiền thừa ba lon
Ai uống ba lon thừa
Cái chậu cây uống
Chụp ảnh lúc còn tỉnh
Ảnh sau rất nhoè
`),
  'Đám cưới': phrases(`
Quỳ gối cầu hôn
Quỳ nhầm vũng nước
Nhẫn rơi xuống cống
Vớt nhẫn dưới cống
Nói có đi mọi người nhìn
Xem ngày lành tháng tốt
Thầy phán ngày thứ Ba
Bê tráp ăn hỏi
Tráp trầu cau nặng ghê
Trao duyên quên mặt
Lợn quay đi ăn hỏi
Tranh cãi số bàn tiệc
Mời 200 dự 300
Mời 300 dự 80
Mua thêm bàn phút chót
Viết 400 thiệp
Viết sai tên chú Ba
Gửi thiệp qua Messenger
Người lạ nhắn lâu rồi không gặp
Biết ngay là mời cưới
Mở app xem số dư
Phong bì bao nhiêu thì vừa
Tra bảng giá phong bì
Quên bỏ tiền vào phong bì
Quên ghi tên phong bì
Bỏ nhầm phong bì tiền điện
Chụp ảnh cưới 40 độ
Vest dày giữa tháng Sáu
Cười từ 5 giờ sáng
Mỏi cơ mặt
Ảnh cưới không ai nhận ra
Mẹ hỏi đây là ai
Trang điểm bong giữa lễ
Dặm lại phấn
Áo cưới dẫm gấu
Tung hoa cưới
Hoa bay trúng quạt trần
Hội chị em lao vào
Hội FA né hoa
Chú rể say trước giờ lễ
Cô dâu uống hộ
Phù rể mất nhẫn
Nhẫn ở túi kia
Đọc lời thề từ điện thoại
Điện thoại hết pin
Thề bằng trí nhớ
Đồng ý điều khoản sử dụng
Chưa ai đọc điều khoản
Rót tháp ly sâm banh
Tháp ly rung nhẹ
Cắt bánh cưới bằng xốp
Chỉ tầng dưới là bánh thật
Khói lạnh phun mù mịt
Không thấy cô dâu đâu
MC nói quá 40 phút
Nhạc sống chú Tư hát
Chú Tư chưa chịu xuống
Mở đầu bằng Duyên phận
Loa rung cả xóm
Trẻ con chạy quanh rạp
Rạp che giữa đường
Xe cứu hoả xin đi nhờ
Ăn cỗ từ 10 giờ sáng
Gà luộc, xôi, giò, canh măng
Chia phần mang về túi nilon
Bà ngoại gói hết đĩa tôm
Tranh đĩa tôm với bà
Bà thắng tuyệt đối
Chúc trăm năm hạnh phúc
Chúc sớm có tin vui
Đếm phong bì đêm tân hôn
Lỗ vốn vẫn vui
Ghi sổ để đi lại
Bao giờ tới lượt cháu
Trốn khỏi bàn các cô
Rửa bát sau tiệc cưới
Về chung một repo
Merge hai sổ hộ khẩu
Chia quyền admin trong nhà
Vợ có quyền root
`),
  'Vườn cây': phrases(`
Gieo hạt
Ngồi nhìn hạt nảy mầm
Hạt mới gieo mười phút
Đào lên xem mọc chưa
Vùi lại, xin lỗi hạt
Tưới cây
Tưới nhiều quá, cây bơi
Quên tưới, cây giận
Cây héo để ăn vạ
Nói chuyện với cây
Cây không rep
Mở nhạc cho cây nghe
Cây thích nhạc vàng
Đặt tên cho cây xương rồng
Ôm xương rồng nhầm
Nhổ gai bằng nhíp
Xương rồng chết khát
Giết được cả xương rồng
Trồng cây nhựa cho chắc
Cây nhựa cũng héo
Tỉa cành khô
Tỉa nhầm cành sống
Dead code là cành khô
Bón phân đúng liều
Mùi phân bay sang sếp
Bắt ốc sên
Ốc sên chạy trốn chậm
Bắt lại ốc sên lần hai
Sâu ăn hết lá non
Sâu hoá bướm, tha
Bướm quay lại đẻ sâu
Ong tới thăm hoa
Ong nhầm áo vàng là hoa
Đứng im cho ong ngửi
Chạy, ong gọi bạn
Kiến hành quân qua chậu
Kiến họp ở hũ đường
Hoa hướng dương quay đầu
Hướng dương tìm mặt trời
Trời âm u, hoa nhìn nhau
Hái cà chua đầu mùa
Cả vụ được ba quả
Mỗi quả giá trăm nghìn
Trồng rau sạch ban công
Chim ăn trước chủ
Gieo cải ra cỏ
Chăm cỏ hai tuần
Cỏ tốt nhất xóm
Trồng ớt hợp tay
Hành lá mọc trong ly
Cắm khoai lang vào nước
Khoai lang leo rèm cửa
Tỏi mọc mầm trong tủ
Tự nhiên có vườn trong tủ
Ghép cành
Cây ghép ra hai loại bug
Uốn bonsai mười năm
Bonsai hỏi bao giờ xong
Lan rừng khó chiều
Lan nở lúc đi công tác
Hoa quỳnh nở nửa đêm
Thức canh hoa quỳnh
Ngủ quên, hoa tàn
Bứng cây sang chậu to
Chậu vỡ, rễ lộ
Rễ dài hơn dependency tree
Quét lá đa
Quét xong lá lại rụng
Gió là kẻ thù của chổi
Che lưới chống nắng
Bù đất màu cho chậu
Trùn đất lao động miệt mài
Khen trùn đất
Cây ra lá mới, ăn mừng
Chụp lá mới gửi mẹ
Mẹ gửi lại cả khu vườn
Thua xa mẹ
Nhờ mẹ cứu cây
Cây ở nhà mẹ xanh ngay
Tay này chỉ trồng được bug
`),
  'Thám tử': phrases(`
Soi kính lúp
Kính lúp soi ra mụn
Lấy dấu vân tay
Dấu vân tay là của mình
Vẽ vạch phấn quanh con bug
Chăng dây hiện trường
Dẫm lên hiện trường
Hỏi cung biến toàn cục
Biến toàn cục chối tội
Bằng chứng nằm trong log
Log bị ai xoá
Kẻ xoá log quá vội
Vội nên để quên bash history
Theo dõi nghi phạm
Nghi phạm đi mua trà sữa
Mua trà sữa theo cho giống
Đứng sau tờ báo đục lỗ
Báo ngược, lộ rồi
Đội mũ, dựng cổ áo
Hút tẩu xà phòng
Bong bóng bay khắp phòng
Watson, lại đây xem
Watson đang bận npm install
Điều này quá hiển nhiên
Hiển nhiên mà không giải thích
Loại trừ điều không thể
Loại hết, còn DNS
Hung thủ là quản gia
Nhà này không có quản gia
Vậy thuê quản gia đã
Nối chỉ đỏ trên bảng
Chỉ đỏ quấn vào cổ
Ảnh nào cũng nối về CSS
Vụ án phòng kín
Phòng kín có cửa sau
Cửa sau tên là admin/admin
Nghe lén qua ly thuỷ tinh
Nghe được tiếng ly
Đọc môi qua cửa kính
Họ đang bàn ăn trưa
Giải mã bức mật thư
Mật thư là hoá đơn điện
Tìm mực tàng hình
Hơ lửa cháy mất thư
Kiểm tra bằng chứng ngoại phạm
Lúc đó con ở quán net
Đối chiếu timestamp
Timestamp lệch bảy tiếng
Hung thủ ở múi giờ khác
Dựng lại hiện trường
Đóng vai con bug
Diễn quá đạt, bị bắt
Phục kích trong bụi cây
Muỗi trong bụi cũng phục kích
Bật đèn pin, hết pin
Rượt đuổi trên mái nhà
Mái tôn kêu lộ vị trí
Mất dấu ở ngã ba
Tung đồng xu chọn hướng
Hỏi bà bán xôi
Bà bán xôi biết hết
Tuyển bà bán xôi làm trinh sát
Khoá số 8 vào nhầm tay
Tìm chìa khoá còng
Con bug khai đồng phạm
Đồng phạm ở node_modules
Khám xét node_modules
Lực lượng mỏng quá
Xin lệnh khám xét
Lệnh khám sai chính tả
Gọi Conan tới giúp
Conan tới là có án mạng
Mời Conan về cho lành
Kindaichi thề trên danh dự
Sự thật chỉ có một
Có ba sự thật lận
Tập hợp mọi người ở phòng khách
Chỉ tay: chính là anh
Chỉ nhầm, chỉ lại
Hồ sơ mật đóng dấu đỏ
Khép lại vụ án số 404
Vụ án mở lại vì tái phạm
`),
  'Rừng xanh': phrases(`
Hổ duyệt văn bản
Hổ gầm mic chưa tắt
Vuốt râu hổ
Trả lại sợi râu cho hổ
Cáo mượn oai hổ
Hổ đòi phí bản quyền oai
Sư tử chải bờm
Sư tử sấy bờm hỏng
Vua rừng xin nghỉ trưa
Sư tử cái đi làm hết
Sư tử đực họp chiến lược
Khỉ hái dừa
Khỉ ném dừa trúng sếp
Khỉ chuyền cành nhanh hơn CI
Khỉ bắt chấy cho nhau
Bắt chấy là pair programming
Khỉ giật kính du khách
Đổi chuối lấy lại kính
Khỉ thương lượng giỏi
Một nải mới đủ
Voi con vấp vòi
Voi quên cái gì đó
Voi mà cũng quên
Voi đi qua tiệm gốm
Tiệm gốm đóng cửa vĩnh viễn
Voi sợ con chuột
Chuột không dây cũng sợ
Hươu cao cổ ngó tầng ba
Hươu viêm họng ba mét
Ngựa vằn soi mã vạch
Quét ngựa vằn ở siêu thị
Ngựa vằn mặc sọc cho gầy
Hà mã ngáp to như cửa
Hà mã giảm cân từ mai
Tê giác húc trước nghĩ sau
Tê giác cận thị nặng
Báo chạy 100 cây giờ
Báo con báo đời
Báo cáo của con báo
Cá sấu chảy nước mắt
Nước mắt cá sấu có muối
Trăn siết deadline
Trăn nuốt xong ngủ một tuần
Rắn lột da đổi avatar
Rắn hổ mang bành trướng
Python thật kìa, chạy
Tắc kè đổi màu theo sếp
Tắc kè hỏng, kẹt màu hồng
Con lười đang tới
Con lười vẫn đang tới
Con lười xong sprint 2019
Gấu trúc ăn tre cả ngày
Gấu trúc ngã khỏi cây
Gấu trúc xin bụi mịn cho mắt
Gấu ngựa tìm mật
Tổ ong không đồng ý
Gấu ngủ đông, đừng ping
Ping gấu là tự chịu
Nhím ôm nhau cẩn thận
Tê tê cuộn tròn chờ hết họp
Sóc quên chỗ giấu hạt
Mọc lên cả rừng vì sóc quên
Cú mèo làm ca đêm
Cú xoay đầu xem PR
Vẹt học tiếng Anh giao tiếp
Công xoè đuôi khoe portfolio
Đà điểu chui đầu xuống cát
Production cháy, đà điểu ổn
Đom đóm báo trạng thái online
Dế mèn phiêu lưu
Dế choắt can đừng trêu cốc
Đu dây như Tarzan
Dây là con trăn
Tarzan quên cắt móng
Mowgli lạc trong node_modules
Lần theo vụn bánh mì
Chim ăn hết vụn bánh
Đốn cây nhầm cây nhị phân
Trồng lại cây nhị phân
Nghe rừng kêu lúc nửa đêm
Hết rừng mới thấy cây
`),
} as const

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
`)

/** The phrases of each theme, by theme name. */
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
`),
} as const

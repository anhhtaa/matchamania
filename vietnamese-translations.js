/* =====================================================================
   Matcha Game: Vietnamese translations (DATA ONLY, no game logic)
   - VI.ui is keyed by the exact English text used in the game.
   - Words in {braces} are filled in by the game, keep them as they are.
   - Everything else is keyed by the item id used in data.js / designs.js.
   ===================================================================== */
window.VI = {

/* ---------- menus, buttons, popups ---------- */
ui: {
  'Barista':'Barista', 'Scoop':'Múc bột', 'Whisk':'Đánh trà', 'Build':'Pha chế', 'Serve':'Thưởng thức',
  'Back':'Quay lại', 'Next':'Tiếp', 'Start over':'Làm lại', 'Journal':'Nhật ký', 'Menu':'Menu', 'Close':'Đóng',
  'Resume':'Tiếp tục', 'How to play':'Cách chơi', 'Sound: On':'Âm thanh: Bật', 'Sound: Off':'Âm thanh: Tắt',
  'Save game to file':'Lưu game ra tệp', 'Load game from file':'Tải game từ tệp', 'New game':'Game mới', 'Language':'Ngôn ngữ',
  'New game?':'Chơi game mới?', 'Your journal, shop items and budget will be erased.':'Nhật ký, đồ đã mua trong cửa hàng và ngân sách sẽ bị xóa.',
  'Keep playing':'Chơi tiếp', 'Erase':'Xóa',
  '1 Scoop':'1 Múc bột', 'Scoop, sift':'Múc, rây', '2 Whisk':'2 Đánh matcha', 'Zigzag fast':'Zigzag nhanh', '3 Build':'3 Pha chế', 'Pour, layer':'Rót, trang trí',
  '4 Serve':'4 Phục vụ món', 'Sip, earn $':'Nhấp thử, nhận $', 'Waste costs money. Good drinks pay a bonus.':'Lãng phí sẽ tốn tiền. Đồ uống ngon sẽ được thưởng.',
  'Save file downloaded':'Đã tải tệp lưu', 'Game loaded':'Đã tải game', 'Fresh start.':'Bắt đầu lại.', 'Staff shift: free practice':'Ca nhân viên: luyện tập miễn phí',
  'That is not a save file.':'Đây không phải tệp lưu.', 'That is not a Matcha Game save.':'Đây không phải tệp lưu của game.', 'Save is from a newer version.':'Tệp lưu thuộc phiên bản mới hơn.',

  /* journal */
  'My drinks':'Đồ uống của tôi', 'Real drinks':'Đồ uống đặc biệt', 'Save file':'Tệp lưu', '{n} drinks':'{n} đồ uống',
  'No drinks yet. Serve one and it appears here.':'Chưa có đồ uống nào. Hãy phục vụ một ly và nó sẽ được lưu ở đây.', 'Real drink':'Đồ uống đặc biệt', 'set bonus':'thưởng bộ sưu tập',
  'Traditional':'Truyền thống', 'Classic':'Cổ điển (quán cà phê)', 'Trend':'Đang thịnh hành', 'iced':'có đá', 'hot':'nóng',
  'Your game saves itself in this browser. To keep a copy or move to another device, save a file.':'Game tự lưu trong trình duyệt này. Muốn giữ bản sao hoặc chuyển sang thiết bị khác, hãy lưu ra tệp.',
  'Save to file':'Lưu ra tệp', 'Load from file':'Tải từ tệp', 'File name: matcha-game-save.json. It holds your barista, budget, shop items and journal.':'Tên tệp: matcha-game-save.json. Tệp chứa barista, ngân sách, đồ đã mua và nhật ký của bạn.',

  /* shop */
  'Tool shop':'Cửa hàng dụng cụ', 'Shop':'Cửa hàng', 'Equipped':'Đang dùng', 'Equip':'Trang bị', 'Needs 10 recipes':'Cần 10 công thức', 'save {x} more':'còn thiếu {x}',
  '{name} equipped':'Đã dùng {name}', 'New {tool}! Equipped.':'{tool} mới! Đã dùng.',

  /* waste popup */
  'Keep it':'Giữ lại', 'Dump it':'Đổ đi',

  /* barista page */
  'Any look. Any name.':'Hãy chọn tên và diện mạo', 'Name your barista':'Đặt tên cho barista', 'Your barista':'Barista của bạn',
  'Any name, any language. Up to 16 letters.':'Tên gì cũng được, tối đa 16 ký tự.', 'Random':'Ngẫu nhiên', 'Start brewing':'Vào việc',
  'Girl':'Nữ', 'Boy':'Nam', 'happy':'vui', 'loves it':'mê tít', 'yuck':'ghê',
  'Skin':'Da', 'Hair':'Tóc', 'Face':'Mặt', 'Outfit':'Trang phục', 'Extras':'Phụ kiện',
  'Skin tone':'Tông da', 'Undertone':'Tông phụ', '(cooler ← → warmer)':'(lạnh ← → ấm)',
  'Twelve tones from very fair to very deep. Skin details like freckles, vitiligo and scars are in the Face tab.':'Mười hai tông da từ rất sáng đến rất sẫm. Tàn nhang, bạch biến, sẹo... nằm ở thẻ Mặt.',
  'All':'Tất cả', 'Straight':'Thẳng', 'Wavy':'Gợn sóng', 'Curly':'Xoăn', 'Coily':'Xoăn tít', 'Fabric color':'Màu vải', 'Hair color':'Màu tóc',
  'Face shape':'Dáng mặt', 'round':'tròn', 'oval':'trái xoan', 'square':'vuông', 'Eyes':'Mắt', 'almond':'hạnh nhân', 'curved':'cong', 'sleepy':'ngái ngủ', 'Eye color':'Màu mắt',
  'Brows':'Lông mày', 'Soft':'Mềm', 'Thick':'Dày', 'Arched':'Cong', 'None':'Không', 'Facial hair':'Râu', 'Stubble':'Râu lún phún', 'Mustache':'Ria mép', 'Beard':'Râu quai nón',
  'Skin details':'Chi tiết da', 'Freckles':'Tàn nhang', 'Beauty mark':'Nốt ruồi', 'Blush':'Má hồng', 'Vitiligo':'Bạch biến', 'Scar':'Sẹo',
  'Shirt':'Áo', 'Neckline':'Cổ áo', 'Crew':'Cổ tròn', 'Collar':'Cổ bẻ', 'Turtleneck':'Cổ lọ', 'Apron':'Tạp dề', 'Apron pattern':'Họa tiết tạp dề', 'Plain':'Trơn', 'Stripes':'Sọc', 'Dots':'Chấm bi',
  'Shoulders':'Vai', 'Slim':'Nhỏ', 'Average':'Vừa', 'Broad':'Rộng',
  'Glasses':'Kính', 'Round':'Tròn', 'Square':'Vuông', 'Hat':'Mũ', 'Beanie':'Mũ len', 'Cap':'Mũ lưỡi trai', 'Headband':'Băng đô', 'Flower crown':'Vòng hoa',
  'Your head covering is the hat.':'Khăn trùm đầu của bạn chính là mũ.', 'Hair accessory':'Phụ kiện tóc', 'Clip':'Kẹp', 'Bow':'Nơ', 'Earrings':'Khuyên tai', 'Studs':'Khuyên nụ', 'Hoops':'Khuyên tròn',
  'Assistive':'Hỗ trợ', 'Hearing aid':'Máy trợ thính',

  /* scoop page */
  'Set the furui on the bowl.':'Hãy Đặt đặt furui lên bát.', 'Hold the tin to scoop.':'Nhấn giữ hộp để múc.','Hold the tin to scoop.':'Nhấn giữ hộp để múc.', 'Drop powder on the mesh.':'Thả bột lên lưới rây.',
  'Rub the spoon.':'Rây bằng thìa.', 'Shake the sifter.':'Lắc rây.', 'Shake it over the bowl.':'Lắc rây trên bát.', 'Too fast! Spilled.':'Nhanh quá! Đổ ra rồi.',
  'Unsifted! Lumps later.':'Chưa rây! Sẽ vón cục.', 'A few bits stay.':'Còn vài hạt đọng lại.', 'All through!':'Rây hết rồi!', 'Scoop is empty.':'Muỗng đang trống.',
  'Drop the scoop in the tin.':'Thả muỗng vào hộp.', 'A big, heaped scoop!':'Một muỗng đầy ụ!', 'A shallow scoop.':'Một muỗng vơi.', 'Nice scoop. To the mesh.':'Muỗng này đẹp đó. Hãy bỏ lên lên lưới.',
  'Overflowing! Drop it on the mesh.':'Tràn rồi nè! Thả lên lưới.', 'Now scoop the matcha.':'Giờ múc matcha nhé.', 'Keep going.':'Tiếp tục nào.', 'Done. Start over to redo.':'Xong rồi. Bấm Làm lại để làm lại.',
  'Ticket: {n} · {g} g':'Phiếu: {n} · {g} g', 'light':'nhẹ', 'regular':'vừa', 'strong':'đậm', 'Perfect!':'Hoàn hảo!', 'A bit light.':'Hơi nhạt.', 'Too strong.':'Quá đậm.',
  'Scoop some matcha first':'Hãy múc matcha trước', 'Press the rest through':'Rây nốt phần còn lại', 'Chashaku · bamboo scoop':'Chashaku · muỗng tre', 'Press spoon':'Miết thìa', 'Furui · sifter':'Furui · rây',
  'tap the box to pick a tin':'chạm vào hộp để chọn loại trà', 'Matcha':'Matcha', 'Matcha box':'Hộp matcha', 'Scroll, hover or tap a tin':'Lướt, rê chuột hoặc chạm vào một hộp',
  'Locked':'Khóa', 'Use this matcha':'Dùng loại này', 'In use':'Đang dùng', 'Unlock {x}':'Mở khóa {x}', 'Start over to change':'Làm lại để đổi', '{x} per gram':'{x} mỗi gram',
  'Sweet':'Ngọt', 'Bitter':'Đắng', 'Umami':'Umami', 'Creamy':'Béo ngậy', 'Grassy':'Vị cỏ', '{name} unlocked!':'Đã mở khóa {name}!',

  /* whisk page */
  'Hot whisk':'Đánh nóng', 'Cold whisk':'Đánh lạnh', 'Milk':'Sữa', 'Foam and flavor change':'Bọt và hương vị sẽ thay đổi', 'Wait for 70 to 80 degrees.':'Chờ nước tới mức 70 đến 80 độ.',
  'Pick a milk. Hold to pour.':'Chọn sữa. Giữ hộp sữa để rót.', 'Hold the bowl to pour.':'Giữ bát để rót.', 'Drag the kettle over the bowl.':'Kéo ấm lên trên bát.', 'Drag the milk over the bowl.':'Kéo sữa lên trên bát.',
  'Zigzag fast!':'Đánh zigzag thật nhanh!', 'Stirring, not whisking!':'Đang khuấy, chưa phải đánh!', 'Splash! Gentler.':'Bắn tung tóe! Nhẹ tay thôi.',
  'Bubbly! Zigzag faster.':'Nhiều bọt to! Đánh nhanh hơn.', 'Foamy! Almost silky.':'Bọt xốp rồi! Sắp mịn.', 'Silky! Stop anytime.':'Mịn rồi! Dừng lúc nào cũng được.',
  'Smooth':'Độ mịn', 'Foam':'Bọt', 'no foam':'chưa có bọt', 'bubbly':'bọt to', 'foamy':'bọt xốp', 'silky microfoam':'bọt siêu mịn',
  'Kettle {t}°C · heating':'Ấm {t}°C · đang đun', 'Kettle {t}°C · cooling':'Ấm {t}°C · đang nguội', 'Overflowing!':'Tràn rồi!', 'Pour and whisk first':'Hãy rót và đánh trước',
  'Your matcha':'Matcha của bạn', 'Temperature just right ({t}°C).':'Nhiệt độ vừa đẹp ({t}°C).', 'Too hot ({t}°C): bitter.':'Quá nóng ({t}°C): bị đắng.', 'Too cool ({t}°C): slow to mix.':'Hơi nguội ({t}°C): khó tan.',
  'About {ml} ml: balanced.':'Khoảng {ml} ml: cân bằng.', 'About {ml} ml: very strong.':'Khoảng {ml} ml: rất đậm.', 'About {ml} ml: a bit watery.':'Khoảng {ml} ml: hơi loãng.',
  'Smooth, no lumps.':'Mịn, không vón cục.', '{n} lumps. Chunky! Sift next time.':'{n} cục vón. Lợn cợn! Lần sau nhớ rây nha.',
  'No foam. Zigzag fast!':'Chưa có bọt. Đánh zigzag nhanh!', 'Still bubbly. Zigzag faster.':'Vẫn còn bọt to. Đánh nhanh hơn.', 'Nicely foamy.':'Bọt xốp đẹp.', 'Silky microfoam!':'Bọt siêu mịn!',
  'Whisk more':'Đánh thêm', 'Continue to Build':'Sang bước Pha chế', 'Chasen · bamboo whisk':'Chasen · chổi tre', 'Electric kettle':'Ấm điện',

  /* build page */
  'Ice':'Đá', 'Syrup':'Siro', 'Topping':'Topping', 'Hot: no ice':'Nóng: không đá', 'Pour the matcha to begin.':'Rót matcha để bắt đầu.', 'Special drink: {name}':'Đồ uống đặc biệt: {name}',
  'Almost: {hint}':'Gần đúng: {hint}', 'Custom drink':'Đồ uống tự chế', 'Iced':'Lạnh (có đá)', 'Hot':'Nóng', 'Stir':'Khuấy', 'Pour the matcha.':'Rót matcha.', 'Glass full!':'Đầy ly rồi!',
  'The bowl is empty.':'Bát đã hết matcha.', 'Put some drink in first.':'Hãy rót đồ uống vào trước.', 'No ice, it is hot!':'Đồ nóng, không bỏ đá!', 'Plenty of ice.':'Đá đủ nhiều rồi.',
  'Nothing to stir yet.':'Chưa có gì để khuấy.', 'Stirred!':'Đã khuấy!', 'Iced: tall glass, ice.':'Lạnh: ly cao, có đá.', 'Hot: a cozy mug.':'Nóng: một chiếc cốc ấm áp.', 'A full cap of foam!':'Lớp bọt đầy rồi!',
  'Pour the matcha first':'Hãy rót matcha trước', 'Hold the carton to pour':'Giữ hộp sữa để rót', 'Tap the bottle to pump':'Chạm vào bình để lấy', 'Espresso, tonic, purees and sauces':'Espresso, tonic, sốt trái cây và các loại sốt',
  'Hold the pitcher to top it':'Giữ bình để thêm kem', 'Hold the jar to sprinkle':'Giữ lọ để rắc', 'Syrup pump':'Chai bơm siro', 'Chawan · tea bowl':'Chawan · bát trà',
  'Keep building':'Tiếp tục pha', 'Serve it':'Lên món', 'About {n} mg caffeine.':'Khoảng {n} mg caffeine.', 'A custom drink.':'Một đồ uống tự chế.',
  'Strength is right.':'Độ đậm vừa đẹp.', 'Use more matcha.':'Cho thêm matcha.', 'Use less matcha.':'Bớt matcha.', 'Add more water.':'Thêm nước.', 'Use less water.':'Bớt nước.',
  'Sweetness is right.':'Độ ngọt vừa đẹp.', 'Add a pump of syrup.':'Thêm một lần bơm siro.', 'Too sweet, skip a pump.':'Ngọt quá, bớt siro lại.', 'Bitterness is gentle.':'Vị đắng nhẹ nhàng.',
  'Too bitter, add milk.':'Đắng quá, nhớ thêm sữa.', 'Smooth and silky.':'Mịn màng.', 'Sift next time.':'Lần sau nhớ rây.', 'Whisk faster for foam.':'Đánh nhanh hơn để có bọt.', 'Looks lovely.':'Trông thật ngon.',
  'Try a foam or topping.':'Thử thêm bọt hoặc topping.', 'very weak':'rất nhạt', 'mild':'nhạt', 'balanced':'cân bằng', 'strong ':'đậm', 'very strong':'rất đậm',
  'Matcha Tea':'Trà matcha', 'Iced Matcha':'Matcha đá', 'Latte':'Latte', 'with {x} Foam':'với bọt {x}', 'with {x}':'với {x}',

  /* serve page */
  'Drag it to {name}.':'Kéo ly cho khách {name}.', '{name} takes a sip...':'{name} nhấp một ngụm...', '{name} made a face.':'{name} nhăn mặt.', '{name} loved it!':'{name} rất thích!',
  'No drink yet':'Chưa có đồ uống', 'Build a drink first.':'Hãy pha một ly trước.', 'New recipe!':'Công thức mới!', 'new real drink!':'đồ uống thật mới!', 'Make another':'Làm ly khác',
  'New recipe in your journal!':'Công thức mới trong nhật ký!', '{set} set complete! Bonus':'Hoàn thành bộ {set}! Thưởng'
},

/* ---------- matcha tins (names are places and plant varieties, they stay the same) ---------- */
tins: {
  saemidori:{grade:'Usucha hằng ngày / latte', note:'tươi sáng, ngọt, hơi chua nhẹ'},
  yabukita:{grade:'Làm latte & nướng bánh', note:'vị thảo mộc, đắng ngọt, đậm đà khi pha sữa'},
  asahi:{grade:'Usucha (trà loãng)', note:'béo mịn, dịu, umami nhẹ'},
  samidori:{grade:'Usucha (trà loãng)', note:'umami, ngọt, thoảng hương cam chanh'},
  gokou:{grade:'Usucha hạng cao cấp', note:'ngọt thanh tao, hậu vị dài, gần như không đắng'},
  okumidori:{grade:'Koicha (trà đặc)', note:'đậm đà, béo ngậy, mặn thơm như rong biển nori'},
  hikari:{grade:'Giới hạn, vụ đầu', note:'mượt mà, hương hoa, ngọt'},
  ichibancha:{grade:'Mẫu thử, 15 g', note:'tươi sáng, ngọt, mùi cỏ mới cắt'}
},

/* ---------- milks ---------- */
milks: {
  water:{name:'Nước lạnh', short:'Nước', line:'trong lành, ít bọt'}, whole:{name:'Sữa nguyên kem', short:'Nguyên kem', line:'béo ngậy'},
  nonfat:{name:'Sữa không béo', short:'Không béo', line:'nhẹ, lộ vị đắng'}, lf:{name:'Sữa không lactose', short:'Không lactose', line:'béo, ngọt hơn chút'},
  oat:{name:'Sữa yến mạch', short:'Yến mạch', line:'ngọt dịu, tròn vị'}, almond:{name:'Sữa hạnh nhân', short:'Hạnh nhân', line:'nhẹ, thơm hạt'},
  soy:{name:'Sữa đậu nành', short:'Đậu nành', line:'vị đất, tạo bọt tốt'}, coconut:{name:'Sữa dừa', short:'Dừa', line:'béo, hương nhiệt đới'}
},

/* ---------- syrups ---------- */
syrupGroups: {'Tea & floral':'Trà & hoa', 'Sweet classics':'Ngọt cổ điển', 'Warm spice':'Gia vị ấm', 'Asian favorites':'Hương vị châu Á', 'Fruit':'Trái cây'},
syrups: {
  earlgrey:{name:'Earl Grey', tag:'cam bergamot, thơm chua nhẹ'}, lavender:{name:'Oải hương (Lavender)', tag:'hương hoa dịu nhẹ'}, rose:{name:'Hoa hồng', tag:'cánh hồng thơm ngát'},
  osmanthus:{name:'Mộc tê (Osmanthus)', tag:'hương hoa, thoảng mơ'}, sakura:{name:'Hoa anh đào', tag:'hương anh đào'}, jasmine:{name:'Hoa nhài', tag:'thanh nhẹ, thơm'},
  honey:{name:'Mật ong', tag:'vàng óng, hương hoa'}, hothoney:{name:'Mật ong cay', tag:'ngọt kèm cay'}, brownsugar:{name:'Đường nâu', tag:'caramel, mật mía'},
  kuromitsu:{name:'Kuromitsu (đường đen Nhật)', tag:'đường đen, khói nhẹ'}, vanilla:{name:'Vani', tag:'ấm, béo'}, caramel:{name:'Caramel', tag:'béo bơ'},
  maple:{name:'Lá phong (Maple)', tag:'ngọt kiểu gỗ'}, whitechoc:{name:'Sô cô la trắng', tag:'rất ngọt, béo sữa'}, hazelnut:{name:'Hạt phỉ', tag:'thơm hạt rang'},
  cinnamon:{name:'Quế', tag:'ấm áp'}, cardamom:{name:'Bạch đậu khấu', tag:'gia vị ngọt'}, gingerhoney:{name:'Gừng mật ong', tag:'cay nồng, ấm'},
  ube:{name:'Khoai môn tím (Ube)', tag:'béo bùi, thơm khoai'}, pandan:{name:'Lá dứa', tag:'thơm vani-dừa'}, sesame:{name:'Mè đen', tag:'bùi, rang thơm'},
  redbean:{name:'Đậu đỏ', tag:'ngọt dịu, bùi'}, yuzu:{name:'Yuzu', tag:'chua thanh, vị cam chanh'}, lychee:{name:'Vải', tag:'hương hoa, trái cây'}, hojicha:{name:'Hojicha', tag:'rang thơm ấm'},
  strawberry:{name:'Dâu tây', tag:'ngọt như mứt'}, blueberry:{name:'Việt quất', tag:'chua nhẹ vị quả mọng'}, mango:{name:'Xoài', tag:'chín ngọt, nhiệt đới'},
  banana:{name:'Chuối', tag:'béo như kẹo'}, peach:{name:'Đào', tag:'mềm, mọng nước'}, coconutsyr:{name:'Dừa', tag:'nắng ấm, béo'}
},

/* ---------- foams, toppings, extras ---------- */
foams: {
  matchafoam:{name:'Bọt matcha', short:'Matcha', tag:'vị đất, kem ngọt'}, seasalt:{name:'Kem muối biển', short:'Kem muối biển', tag:'mặn ngọt'},
  vanillacream:{name:'Kem ngọt vani', short:'Kem vani', tag:'vani, mịn'}, earlgreycream:{name:'Kem Earl Grey', short:'Kem Earl Grey', tag:'kem bergamot'},
  honeycream:{name:'Kem mật ong', short:'Kem mật ong', tag:'vàng óng, mịn'}, ubefoam:{name:'Bọt khoai môn tím', short:'Khoai tím', tag:'khoai tím, bùi'},
  strawfoam:{name:'Bọt dâu', short:'Dâu', tag:'kem trái cây'}, cookiefoam:{name:'Bọt bơ bánh quy', short:'Bơ bánh quy', tag:'bánh quy gia vị'},
  cocofoam:{name:'Kem dừa (thuần chay)', short:'Kem dừa', tag:'nhiệt đới, béo'}, whitecfoam:{name:'Bọt sô cô la trắng', short:'Sô cô la trắng', tag:'ngọt như tráng miệng'},
  chocfoam:{name:'Bọt kem sô cô la', short:'Kem sô cô la', tag:'kem cacao'}
},
tops: {
  cinnamonpow:{name:'Bột quế', short:'Quế', tag:'gia vị ấm'}, cocoa:{name:'Bột cacao', short:'Cacao', tag:'cacao đắng ngọt'}, dust:{name:'Bột matcha', short:'Bột matcha', tag:'hậu vị cỏ'},
  coconut:{name:'Dừa nướng', short:'Dừa nướng', tag:'dừa rang thơm'}, sesame:{name:'Mè đen', short:'Mè đen', tag:'bùi'}, salt:{name:'Muối biển vảy', short:'Muối biển', tag:'mặn nhẹ'},
  cookie:{name:'Vụn bánh quy', short:'Vụn bánh quy', tag:'bánh quy gia vị'}, choccookie:{name:'Vụn bánh quy sô cô la', short:'Vụn sô cô la', tag:'sô cô la giòn'},
  strawdry:{name:'Dâu sấy lạnh', short:'Dâu sấy', tag:'chua ngọt'}, pistachio:{name:'Hạt dẻ cười nghiền', short:'Hạt dẻ cười', tag:'xanh, bùi'},
  rosepetal:{name:'Cánh hồng sấy', short:'Cánh hồng', tag:'hương hoa'}, bananachip:{name:'Chuối sấy giòn', short:'Chuối sấy', tag:'giòn ngọt'}, boba:{name:'Trân châu', short:'Trân châu', tag:'dai, đường nâu'}
},
extras: {
  espresso:{name:'Một shot espresso', short:'Espresso', tag:'cà phê đậm, đắng'}, tonic:{name:'Nước tonic', short:'Tonic', tag:'có ga, đắng ngọt'},
  coconutwater:{name:'Nước dừa', short:'Nước dừa', tag:'nhẹ, ngọt, nhiệt đới'}, strawpuree:{name:'Sốt dâu tây', short:'Sốt dâu', tag:'trái cây thật, ngọt như mứt'},
  mangopuree:{name:'Sốt xoài', short:'Sốt xoài', tag:'chín, nhiệt đới'}, blueberrypuree:{name:'Sốt việt quất', short:'Sốt việt quất', tag:'chua nhẹ'},
  bananapuree:{name:'Sốt chuối', short:'Sốt chuối', tag:'béo như kẹo'}, pistachiosauce:{name:'Sốt hạt dẻ cười', short:'Sốt hạt dẻ cười', tag:'bùi, ngọt'}, chocsauce:{name:'Sốt sô cô la', short:'Sốt sô cô la', tag:'cacao đậm'}
},

/* ---------- real drinks (name, one-line hint) ---------- */
recipes: {
  dubai:{name:'Matcha kiểu Dubai', hint:'hạt dẻ cười + kem sô cô la'}, dirty:{name:'Dirty Matcha', hint:'latte matcha + espresso rót lên trên'},
  tonic:{name:'Matcha Tonic', hint:'matcha rót lên tonic và đá, không sữa'}, strawberry:{name:'Matcha dâu', hint:'dâu + sữa + matcha'},
  ube:{name:'Latte matcha khoai môn tím', hint:'khoai tím + latte matcha'}, earlgrey:{name:'Latte matcha Earl Grey', hint:'Earl Grey + latte matcha'},
  honeycin:{name:'Matcha mật ong quế', hint:'mật ong + quế phủ trên'}, cloud:{name:'Cloud Matcha (matcha mây)', hint:'lớp kem nổi phía trên'},
  coconut:{name:'Matcha dừa', hint:'sữa dừa hoặc nước dừa'}, sweetlatte:{name:'Latte matcha ngọt', hint:'latte với một loại siro ngọt'},
  icedlatte:{name:'Latte matcha đá', hint:'matcha, sữa lạnh và đá'}, hotlatte:{name:'Latte matcha nóng', hint:'matcha và sữa nóng'},
  shot:{name:'Shot matcha', hint:'đậm đặc, một lượng nhỏ'}, koicha:{name:'Koicha (trà đặc)', hint:'4 g trong 30-40 ml, nóng, không sữa'}, usucha:{name:'Usucha (trà loãng)', hint:'2 g trong 70 ml, nóng, không sữa'}
},
/* the "needs ..." part of the almost-match hint */
recipeChecks: {
  'pistachio sauce (2 pumps)':'sốt hạt dẻ cười (2 lần bơm)', 'chocolate cream foam':'bọt kem sô cô la', 'milk':'sữa', 'iced':'ly có đá', 'espresso':'espresso', 'matcha':'matcha',
  'tonic water':'nước tonic', 'no milk':'không sữa', 'ice':'đá', 'matcha on top':'matcha ở trên cùng', 'strawberry':'dâu', 'ube':'khoai môn tím', 'Earl Grey':'Earl Grey', 'honey':'mật ong',
  'cinnamon':'quế', 'cream on top':'lớp kem phía trên', 'base':'nền sữa hoặc nước dừa', 'coconut':'dừa', 'sweet syrup':'một loại siro ngọt', 'no extras':'không thêm đồ phụ',
  'hot':'ly nóng', 'plain':'đồ uống đơn giản', 'only matcha':'chỉ có matcha', 'small':'lượng nhỏ', 'grams':'đủ số gram', 'thick':'đặc', 'hot whisk':'đánh nóng', 'thin':'loãng'
},

/* ---------- random lines (6 each, picked at random) ---------- */
starLines: {
  5:['Hoàn hảo!','Matcha ngon nhất mình từng uống!','Đỉnh chóp quán matcha!','Mình sẽ luôn nhớ vị này.','Mười trên năm điểm!','Đẳng cấp!'],
  4:['Ngon quá.','Rất tuyệt!','Ôi, đúng ý rồi.','Đúng thứ mình cần.','Mượt và ngon.','Gần như hoàn hảo!'],
  3:['Ổn đấy!','Khá ngon.','Cũng được.','Không tệ chút nào.','Mình sẽ uống lại.','Cũng gần tới rồi!'],
  2:['Hmm.','Cũng tạm...','Cần cải thiện thêm.','Gần đúng rồi, nhưng chưa tới.','Lạ lạ...','Còn cần tiến bộ.'],
  1:['Cho mình xin ly nước nhé?','Ơ... trời ơi.','Đừng nhắc đến ly này nữa.','Quay lại luyện tập đi.','Thật là dũng cảm khi làm ra ly này.','Rối loạn vị giác.']
},
causeLines: {
  bitter:['Đắng quá!','Trời, đắng thật!','Mặt nhăn vì đắng.','Lần sau thêm sữa nhé.','Đắng gắt!','Ôi, đắng!'],
  sweet:['Ngọt quá!','Ngập đường rồi!','Ê cả răng!','Thèm ngọt thắng rồi.','Ngọt quá đà!','Đây là nước đường, không phải matcha!'],
  weak:['Như uống sữa vậy.','Matcha đâu rồi?','Cần thêm matcha.','Nhạt quá...','Chỉ thoảng chút xanh.','Nhợt nhạt và e thẹn.'],
  strong:['Trời, đậm quá!','Matcha dồn dập!','Đậm! Rất đậm.','Tỉnh cả người.','Dữ dội!','Đậm như sấm.'],
  lumps:['Lợn cợn! Nhớ rây nhé.','Có hạt lổn nhổn?!','Matcha này có rây không vậy?','Vón cục khắp nơi!','Bột bị vón!','Lần sau dùng furui nhé!'],
  silky:['Mịn màng!','Mượt như lụa.','Êm ái quá!','Lớp bọt tuyệt vời!','Mây kem bồng bềnh!','Mịn hoàn hảo.']
},
wasteTitles:['KHOAN!','NÀY!','THẬT À?','KHÔNGGG!','ÔI KHÔNG!'],
wasteLines:['Người trồng lá trà vừa thở dài.','Đồ đánh matcha đang phán xét bạn.','Bà ngoại ở Uji vừa há hốc miệng.','Hộp matcha đang khóc.','Matcha sẽ để bụng chuyện này đấy.','Cái rây đang sốc.','Ở đâu đó, một lá trà vừa rơi lệ.','Muỗng matcha đã rất đẹp mà!'],

/* ---------- shop: tiers, tool names, design names ---------- */
tiers: {Starter:'Khởi đầu', Common:'Thường', Rare:'Hiếm', Epic:'Sử thi', Legendary:'Huyền thoại'},
tools: {chawan:{label:'Chawan', sub:'bát trà'}, furui:{label:'Furui', sub:'rây'}, chasen:{label:'Chasen', sub:'chổi tre'}, chashaku:{label:'Chashaku', sub:'muỗng tre'}},
designs: {
  chawan:{raku:'Raku thường ngày', sakura:'Hoa anh đào nở', shino:'Shino đốm', hagi:'Hagi hồng phấn', indigo:'Sóng chàm', celadon:'Men ngọc rạn', koi:'Ao cá koi', fuji:'Núi Phú Sĩ', tenmoku:'Tenmoku đốm dầu', kintsugi:'Kintsugi vàng', neko:'Bát mèo Neko', starry:'Đêm đầy sao'},
  furui:{steel:'Lưới thép', bamboo:'Viền tre', pink:'Men pastel', mint:'Chấm bi bạc hà', copper:'Viền đồng', gold:'Viền vàng', heart:'Rây trái tim', flower:'Rây bông hoa', cat:'Rây tai mèo', beadsteel:'Rây bi, thép', beadpastel:'Rây bi, pastel', beadgold:'Rây bi, vàng'},
  chasen:{natural:'Tre tự nhiên', smoked:'Tre hun khói', sakura:'Nhuộm hoa anh đào', mint:'Nhuộm bạc hà', moss:'Xanh rêu', lavender:'Oải hương', ink:'Đen mực', indigo:'Chàm', ribbon:'Trắng ruy băng', sunset:'Đầu hoàng hôn', rosegold:'Dải vàng hồng', gold:'Đầu vàng'},
  chashaku:{bamboo:'Tre', smoked:'Tre hun khói', maple:'Gỗ phong', cherry:'Gỗ anh đào', mint:'Sơn mài bạc hà', rose:'Sơn mài hồng', ebony:'Gỗ mun', silver:'Khảm bạc', inlay:'Khảm vàng', sakura:'Khảm hoa anh đào', leaf:'Đầu lá cuộn', heartc:'Đầu trái tim'}
},

/* ---------- hair style names on the Hair tab ---------- */
hair: {short:'Ngắn', bob:'Bob', long:'Dài', wavy:'Sóng', curly:'Xoăn', afro:'Afro', puffs:'Búi bông', braids:'Tết', locs:'Dreadlock', buns:'Búi hai bên', pony:'Đuôi ngựa', fade:'Cắt fade', bald:'Trọc', hijab:'Hijab', turban:'Khăn turban',
       sweep:'Rẽ lệch', longcurly:'Xoăn dài', cornrows:'Tết sát da đầu', knots:'Búi Bantu', pigtails:'Hai bím', topknot:'Búi đỉnh đầu', undercut:'Undercut'}


      };
window.VI = VI;

/* ---------- extra entries used by the menu, save code, shop and drink names ---------- */
Object.assign(VI.ui, {
  'Sound':'Âm thanh', 'On':'Bật', 'Off':'Tắt', 'Budget':'Ngân sách',
  'File name':'Tên tệp', 'It holds your barista, budget, shop items and journal.':'Tệp chứa barista, ngân sách, đồ đã mua và nhật ký của bạn.',
  'Save {n} more':'Còn thiếu {n}', '{item} equipped':'Đã dùng {item}',
  'Ticket':'Phiếu', 'aim ~{n} ml':'mục tiêu ~{n} ml', 'Keep whisking.':'Tiếp tục đánh nhé.', 'Start over to switch':'Làm lại để chuyển',
  'Extras#build':'Thêm vị',
  'Install app':'Cài ứng dụng', 'Save code':'Mã lưu', 'Copy code':'Sao chép mã', 'Copied!':'Đã sao chép!', 'Load code':'Tải mã',
  'Paste a save code here':'Dán mã lưu vào đây', 'That code does not work.':'Mã này không dùng được.',
  'Copy this code to move your game to another device, then paste it there.':'Sao chép mã này để chuyển game sang thiết bị khác, rồi dán vào đó.'
});

/* ---------- welcome page, ads, pay line ---------- */
Object.assign(VI.ui, {
  'Advertisement':'Quảng cáo', 'Sponsored':'Được tài trợ', 'Play':'Chơi ngay', 'Continue':'Tiếp tục',
  'Welcome back, {name}!':'Chào mừng trở lại, {name}!', 'Make matcha drinks for your customers.':'Pha đồ uống matcha cho khách hàng.',
  'How it works':'Cách chơi', 'Privacy':'Quyền riêng tư', 'Pay {a} · ingredients {b}':'Tiền công {a} · nguyên liệu {b}',
  'Pick your barista':'Chọn barista của bạn', 'Scoop and sift the matcha':'Xúc và rây bột matcha', 'Whisk it into foam':'Đánh matcha cho nổi bọt',
  'Build your drink':'Pha chế đồ uống', 'Serve it to a customer':'Phục vụ khách hàng', 'Earn a little, buy better tools.':'Kiếm một ít tiền, mua dụng cụ tốt hơn.',
  'Start a new game?':'Bắt đầu game mới?', 'Your saved progress will be erased.':'Tiến trình đã lưu sẽ bị xóa.',
  'Your progress saves on this device.':'Tiến trình được lưu trên thiết bị này.'
});

/* ---------- intro text, saving notes, stricter customer messages ---------- */
Object.assign(VI.ui, {
  'You freestyle your own matcha drink. Scoop, whisk, build, then serve it to a customer. The customer is the judge, so make something they will like.':'Bạn tự do sáng tạo ly matcha của riêng mình. Xúc, đánh, pha chế rồi phục vụ cho khách. Khách là giám khảo, nên hãy làm món họ sẽ thích.',
  'Too sweet, too weak, too bitter or lumpy? The rating drops. A real matcha recipe scores best.':'Quá ngọt, quá nhạt, quá đắng hoặc còn vón cục? Điểm sẽ thấp. Làm theo công thức matcha thật sẽ được điểm cao nhất.',
  'Better ratings pay more, but money comes slowly.':'Điểm càng cao thì tiền công càng nhiều, nhưng kiếm tiền khá chậm.',
  'Saving your game':'Lưu game của bạn',
  'Your game saves automatically in this browser on this device. To keep your progress, play in the same browser, do not clear your site data, and do not use private or incognito mode.':'Game tự động lưu trong trình duyệt này trên thiết bị này. Để giữ tiến trình, hãy chơi trên cùng một trình duyệt, không xóa dữ liệu trang web và không dùng chế độ riêng tư hoặc ẩn danh.',
  'Your game saves automatically on this phone.':'Game tự động lưu trên điện thoại này.',
  'Your progress saves automatically on this phone.':'Tiến trình tự động lưu trên điện thoại này.',
  'Your progress saves automatically in this browser. Keep playing in the same browser and do not clear site data.':'Tiến trình tự động lưu trong trình duyệt này. Hãy chơi trên cùng một trình duyệt và đừng xóa dữ liệu trang web.',
  'Download the app':'Tải ứng dụng', 'Coming soon':'Sắp ra mắt'
});
Object.assign(VI.causeLines, {
  hot:['Có vị khét. Dùng nước nguội hơn nhé.', 'Hơi cháy rồi. Lần sau dùng nước khoảng 80°C.', 'Nước nóng quá nên matcha bị đắng.'],
  off:['Chưa đúng ý tôi lắm.', 'Uống được, nhưng chưa phải matcha ngon.', 'Cần cân bằng hơn. Thử khoảng 3 g matcha, 100 ml nước, 100 ml sữa.']
});

/* ---------- glass space ---------- */
Object.assign(VI.ui, {
  'Enough of that. Leave room for the rest.':'Đủ rồi. Hãy chừa chỗ cho các nguyên liệy khác.',
  'That is plenty of syrup.':'Siro vậy là nhiều rồi.'
});

/* ---------- flavor harmony ---------- */
Object.assign(VI.ui, {
  'Balance':'Cân bằng', 'Flavors':'Hương vị',
  'needs more sweet':'cần ngọt hơn', 'a bit too sweet':'hơi ngọt quá', 'balanced':'cân bằng', 'simple':'đơn giản', 'good':'tốt', 'great together':'rất hợp nhau', 'unrelated':'không liên quan', 'clashing':'xung khắc', 'too many':'quá nhiều',
  'Sweet and bitter are in balance.':'Vị ngọt và vị đắng cân bằng.', 'Too bitter for this sweetness. Add syrup or milk.':'Đắng quá so với độ ngọt. Thêm siro hoặc sữa.', 'Too sweet for this bitterness. Use less syrup.':'Ngọt quá so với vị đắng. Dùng ít siro hơn.',
  'The flavors go well together.':'Các hương vị rất hợp nhau.', 'Simple and clean.':'Đơn giản và thanh.', 'A tasty flavor choice.':'Một lựa chọn hương vị ngon.',
  'Too many flavors at once. Keep it to one or two.':'Quá nhiều hương vị cùng lúc. Chỉ nên chọn một hoặc hai.', '{a} and {b} do not really go together.':'{a} và {b} không thật sự hợp nhau.',
  '{a} and {b} clash.':'{a} và {b} xung khắc nhau.', 'Those flavors clash: {a} and {b}.':'Hai vị này khắc nhau: {a} và {b}.', 'The water was too hot. Aim for about 80°C.':'Nước quá nóng. Hãy dùng nước khoảng 80°C.'
});
Object.assign(VI.causeLines, {
  clash:['Các hương vị đang chọi nhau.', 'Hmm, sự kết hợp này làm tôi bối rối.', 'Các vị này không hợp nhau.'],
  busy:['Nhiều hương vị quá! Lần sau đơn giản hơn nhé.', 'Ly này có quá nhiều thứ.', 'Chọn một hai hương vị thôi để chúng tỏa sáng.'],
  pairs:['Các hương vị hợp nhau quá!', 'Sự kết hợp thật đáng yêu.', 'Matcha và hương vị này là một cặp hoàn hảo.'],
  needsweet:['Hơi đắng. Thêm chút ngọt sẽ ngon hơn.', 'Đậm và đắng. Lần sau thêm siro nhé.', 'Vị đắng cần chút ngọt để cân bằng.'],
  toosweet:['Ngọt quá so với matcha này.', 'Vị ngọt lấn át matcha.', 'Ít siro thôi nhé. Ngọt quá.']
});

/* ---------- drink name, tins, music ---------- */
Object.assign(VI.ui, {'Drink name: {name}':'Tên đồ uống: {name}', 'Regular':'Vừa', 'Music':'Nhạc', 'Powder color':'Màu bột'});

/* =====================================================================
   Softer, more natural Vietnamese (friendly "mình / bạn", gentle "nhé / nha / nè").
   These entries come last, so they replace the older wording above.
   ===================================================================== */
Object.assign(VI.ui, {
  /* tabs, buttons, menu */
  'Serve':'Phục vụ', '4 Serve':'4 Phục vụ', 'Next':'Tiếp theo', 'Start over':'Làm lại', 'Resume':'Chơi tiếp', 'How to play':'Cách chơi', 'New game':'Chơi mới',
  'Sip, earn $':'Khách nếm, nhận $', 'Zigzag fast':'Đánh zigzag nhanh', 'Waste costs money. Good drinks pay a bonus.':'Lãng phí sẽ mất tiền, còn ly ngon thì được thưởng nhé.',
  'New game?':'Chơi lại từ đầu?', 'Your journal, shop items and budget will be erased.':'Nhật ký, đồ trong cửa hàng và tiền của bạn sẽ bị xóa hết nhé.',
  'Fresh start.':'Bắt đầu lại nào.', 'Staff shift: free practice':'Ca của nhân viên: luyện tập miễn phí nha',
  'Any look. Any name.':'Muốn trông thế nào cũng được. Tên gì cũng được.', 'Any name, any language. Up to 16 letters.':'Tên gì cũng được, tối đa 16 ký tự nhé.',
  'Start brewing':'Bắt đầu pha', 'Name your barista':'Đặt tên cho barista',
  /* guide */
  'Quick guide':'Hướng dẫn nhanh', 'Skip':'Bỏ qua', 'End':'Kết thúc', 'Got it!':'Mình hiểu rồi!', 'Show me around':'Hướng dẫn mình nhé',
  'Start here: pick Girl or Boy.':'Bắt đầu nào: chọn bạn Nữ hoặc Nam nhé.',
  'Tap these tabs to change skin, hair, face and clothes. Tap any choice to try it.':'Chạm vào các thẻ này để đổi da, tóc, khuôn mặt và trang phục. Chạm vào lựa chọn nào để thử thử nhé.',
  'Type a name for your barista. Any language works.':'Đặt tên cho barista của bạn nhé. Tên ngôn ngữ nào cũng được.',
  'No idea what to pick? Tap Random for a surprise.':'Chưa biết chọn gì? Chạm Ngẫu nhiên để có bất ngờ nhé.',
  'Happy with your barista? Press Start brewing.':'Ưng ý rồi chứ? Bấm Bắt đầu pha nhé.',
  'Tap the matcha box to choose a tin. Every tin tastes different.':'Chạm vào hộp matcha để chọn loại trà. Mỗi loại có một hương vị riêng đó.',
  'Drag the furui (sifter) onto the bowl.':'Kéo cái rây furui đặt lên bát nhé.',
  'Drag the scoop into the tin.':'Kéo muỗng vào hộp trà nhé.',
  'Now press and hold the tin to fill the scoop. Let go when it looks right.':'Giờ nhấn giữ hộp trà để múc đầy muỗng. Thả tay khi thấy vừa ý nhé.',
  'Drag the full scoop onto the sifter.':'Kéo muỗng đầy bột đặt lên rây nhé.',
  'Rub the spoon (or shake the sifter) over the bowl so the powder falls through.':'Miết thìa (hoặc lắc rây) trên bát để bột rơi xuống thật mịn nhé.',
  'This shows how much matcha is in the bowl. Aim for about 2 g.':'Chỗ này cho biết trong bát có bao nhiêu matcha. Khoảng 2 g là vừa nhé.',
  'Done? Press Next.':'Xong rồi chứ? Bấm Tiếp theo nhé.',
  'Hot whisk uses the kettle. Cold whisk uses milk.':'Đánh nóng dùng ấm nước. Đánh lạnh dùng sữa.',
  'Hot whisk: the kettle heats on its base. At 70 to 80 degrees, drag it over the bowl.':'Đánh nóng: ấm sẽ nóng lên khi đặt trên đế. Khi nước còn 70 đến 80 độ, kéo ấm lên trên bát nhé.',
  'Press and hold the bowl to pour. Let go when there is enough.':'Nhấn giữ bát để rót. Thả tay khi đủ nước nhé.',
  'Drag the whisk into the bowl and zigzag fast. Keep going until the foam turns silky.':'Kéo chổi tre vào bát rồi đánh zigzag thật nhanh nhé. Đánh đến khi bọt mịn như lụa thì thôi.',
  'Cold whisk: choose your milk here, then drag the milk over the bowl.':'Đánh lạnh: chọn sữa ở đây, rồi kéo sữa lên trên bát nhé.',
  'Smooth enough? Press Next.':'Đủ mịn chưa? Bấm Tiếp theo nhé.',
  'Choose an iced or hot glass first. Stir mixes the layers.':'Chọn ly đá hoặc ly nóng trước nhé. Nút Khuấy sẽ trộn các lớp lại với nhau.',
  'Press and hold your bowl to pour the matcha into the glass.':'Nhấn giữ bát để rót matcha vào ly nhé.',
  'Press and hold the milk carton to pour. Tap the name under it to pick another milk.':'Nhấn giữ hộp sữa để rót. Chạm vào tên bên dưới để đổi loại sữa khác nhé.',
  'Tap the bottle to pump syrup. Tap the name under it to pick a flavor.':'Chạm vào chai để bơm siro. Chạm vào tên bên dưới để chọn hương vị nhé.',
  'Tap the ice to drop in cubes. Iced glass only.':'Chạm vào đá để thả đá viên vào ly. Chỉ dùng cho ly đá nhé.',
  'Press and hold the pitcher to add foam on top.':'Nhấn giữ bình để phủ lớp bọt lên trên nhé.',
  'Press and hold the jar to sprinkle a topping.':'Nhấn giữ lọ để rắc topping nhé.',
  'This card tells you how your drink is doing.':'Thẻ này cho bạn biết ly của mình đang thế nào.',
  'All set? Press the green button to serve it.':'Xong hết rồi chứ? Bấm nút xanh để mang ra phục vụ nhé.',
  'Drag your drink to the customer.':'Kéo ly nước đến chỗ khách nhé.',
  'The customer tells you what they think here.':'Khách sẽ nói cảm nhận của họ ở đây.',
  'Good drinks earn coins. Waste costs coins.':'Ly ngon sẽ có tiền thưởng. Lãng phí thì mất tiền nha.',
  'Then press Make another to keep playing.':'Sau đó bấm Pha ly khác để chơi tiếp nhé.',
  /* scoop page hints */
  'Set the furui on the bowl.':'Đặt cái rây furui lên bát nhé.', 'Hold the tin to scoop.':'Nhấn giữ hộp trà để múc nhé.', 'Hold the tin to scoop':'Nhấn giữ hộp trà để múc',
  'Drop it on the mesh.':'Thả bột lên lưới rây nha.', 'Rub the spoon.':'Miết nhẹ thìa trên rây nhé.', 'Shake the sifter.':'Lắc nhẹ cái rây nhé.', 'Shake it over the bowl.':'Lắc rây trên bát nhé.',
  'Too fast! Spilled.':'Nhanh quá, bột đổ mất rồi!', 'Unsifted! Lumps later.':'Chưa rây là bột sẽ vón cục đó nha!', 'A few bits stay.':'Còn sót ít bột thôi.', 'All through!':'Rây xong hết rồi!',
  'Scoop is empty.':'Muỗng đang trống nè.', 'Drop the scoop in the tin.':'Thả muỗng vào hộp trà trước nhé.', 'A big, heaped scoop!':'Một muỗng đầy ắp luôn!', 'A shallow scoop.':'Muỗng hơi vơi một chút.',
  'Nice scoop. To the mesh.':'Muỗng đẹp quá. Mang lên lưới rây nhé.', 'Overflowing! Drop it on the mesh.':'Đầy tràn rồi! Thả lên lưới rây nhé.', 'Now scoop the matcha.':'Giờ múc matcha thôi nào.',
  'Keep going.':'Cứ từ từ làm tiếp nhé.', 'Done. Start over to redo.':'Xong rồi nè. Muốn làm lại thì bấm Làm lại nhé.', 'tap the box to pick a tin':'chạm vào hộp để chọn loại trà', 'Scroll, hover or tap a tin':'Cuộn hoặc chạm vào một hộp trà nhé',
  /* whisk page hints */
  'Wait for 70 to 80 degrees.':'Chờ nước nguội còn khoảng 70 đến 80 độ nhé.', 'Pick a milk. Hold to pour.':'Chọn sữa rồi nhấn giữ để rót nhé.', 'Hold the bowl to pour.':'Nhấn giữ bát để rót nhé.',
  'Drag the kettle over the bowl.':'Kéo ấm lên trên bát nhé.', 'Drag the milk over the bowl.':'Kéo sữa lên trên bát nhé.', 'Zigzag fast!':'Đánh zigzag thật nhanh nè!', 'Stirring, not whisking!':'Đang khuấy thôi, chưa phải đánh nha!',
  'Splash! Gentler.':'Bắn tung tóe rồi! Nhẹ tay chút nhé.', 'Bubbly! Zigzag faster.':'Bọt to quá! Đánh nhanh hơn chút nhé.', 'Foamy! Almost silky.':'Bọt xốp rồi! Sắp mịn rồi nè.', 'Silky! Stop anytime.':'Mịn rồi nè! Dừng lúc nào cũng được.',
  'Keep whisking.':'Đánh thêm chút nữa nhé.', 'Overflowing!':'Tràn mất rồi!', 'Pour and whisk first':'Rót nước và đánh trước nhé',
  /* build page hints */
  'Pour the matcha.':'Rót matcha vào ly nhé.', 'Pour the matcha to begin.':'Rót matcha vào để bắt đầu nhé.', 'Glass full!':'Ly đầy rồi!', 'The bowl is empty.':'Bát hết trà rồi.', 'Put some drink in first.':'Rót chút đồ uống vào trước nhé.',
  'No ice, it is hot!':'Đồ uống nóng nên không bỏ đá nha!', 'Plenty of ice.':'Đá nhiều rồi nè.', 'Nothing to stir yet.':'Chưa có gì để khuấy hết.', 'Stirred!':'Khuấy xong rồi!', 'A full cap of foam!':'Lớp bọt đầy ắp luôn!',
  'Keep building':'Pha tiếp nhé', 'Serve it':'Mang ra phục vụ', 'Enough of that. Leave room for the rest.':'Vậy là đủ rồi nè. Chừa chỗ cho nguyên liệu khác nhé.', 'That is plenty of syrup.':'Siro vậy là nhiều rồi nha.',
  /* serve page */
  'Drag it to {name}.':'Kéo ly đến chỗ {name} nhé.', '{name} takes a sip...':'{name} nhấp thử một ngụm...', '{name} made a face.':'{name} nhăn mặt rồi...', '{name} loved it!':'{name} mê tít luôn!',
  'No drink yet':'Chưa có đồ uống nào', 'Build a drink first.':'Mình pha một ly trước nhé.', 'Make another':'Pha ly khác', 'New recipe!':'Công thức mới!', 'new real drink!':'món thật mới!',
  'New recipe in your journal!':'Công thức mới đã vào nhật ký rồi nè!', '{set} set complete! Bonus':'Đủ bộ {set} rồi! Có thưởng nha',
  'Keep it':'Giữ lại', 'Dump it':'Đổ đi', 'No drinks yet. Serve one and it appears here.':'Chưa có ly nào. Phục vụ một ly là nó sẽ hiện ở đây nhé.'
});
Object.assign(VI.wasteTitles, ['KHOAN ĐÃ!','ƠI ƠI!','THẬT HẢ?','KHÔNGGG!','ÔI KHÔNG!']);
Object.assign(VI.wasteLines, ['Một bác nông dân trồng trà vừa thở dài.','Cái chổi tre đang nhìn bạn đó.','Bà ngoại ở Uji vừa há hốc miệng.','Hộp trà đang khóc thút thít.','Matcha sẽ nhớ chuyện này đó nha.','Cái rây giật mình luôn.','Đâu đó một chiếc lá trà vừa rơi lệ.','Muỗng đó đẹp lắm mà!']);
Object.assign(VI.starLines, {
  5:['Hoàn hảo luôn!','Matcha ngon nhất mình từng uống!','Ngon như ở quán xịn vậy!','Mình muốn đóng khung ly này!','Mười điểm luôn nha!','Tuyệt vời ông mặt trời!'],
  4:['Ngon quá đi!','Tuyệt lắm nha!','Ôi, đúng ý mình luôn.','Đúng cái mình đang cần.','Mượt và thơm ghê.','Gần như hoàn hảo rồi!'],
  3:['Ổn áp đó!','Cũng ngon nha.','Một ly khá chắc tay.','Không tệ chút nào đâu.','Mình sẽ uống lại nè.','Sắp tới rồi, cố lên!'],
  2:['Ưm...','Cũng tạm được...','Cần chỉnh thêm chút nha.','Gần được rồi, mà chưa tới.','Lạ lạ sao đó...','Còn chỗ để tiến bộ nè.'],
  1:['Cho mình xin ly nước nhé?','Ơ... trời ơi.','Mình xin phép không nhắc ly này nữa.','Mình quay lại luyện thêm nha.','Cũng dũng cảm lắm đó.','Vị giác của mình đang rối loạn luôn.']
});
Object.assign(VI.causeLines, {
  bitter:['Đắng quá trời!','Ối, đắng thật đó!','Mặt mình nhăn lại vì đắng.','Lần sau thêm chút sữa nhé.','Đắng nghét luôn!','Ôi, đắng ghê!'],
  sweet:['Ngọt quá trời!','Nhiều đường quá rồi!','Ê cả răng luôn.','Ngọt đến mức mình choáng.','Ngọt gắt luôn!','Ly này giống món tráng miệng hơn là trà.'],
  weak:['Giống uống sữa vậy.','Matcha đâu mất rồi nhỉ?','Cần thêm matcha nè.','Nhạt nhẹ quá...','Chỉ thoang thoảng chút xanh.','Nhạt nhòa và e thẹn ghê.'],
  strong:['Ối, đậm quá!','Matcha mạnh ghê!','Đậm lắm luôn đó!','Tỉnh cả người luôn.','Đậm dữ dội!','Đậm như sấm vậy.'],
  lumps:['Lợn cợn quá! Nhớ rây bột nhé.','Có hạt lổn nhổn nè?!','Bột này có rây chưa vậy?','Vón cục khắp nơi luôn!','Bột bị vón rồi!','Lần sau dùng rây furui nhé!'],
  silky:['Mịn quá!','Mượt như lụa luôn.','Êm ái ghê!','Lớp bọt tuyệt vời!','Mềm mịn như mây.','Mịn hoàn hảo luôn.'],
  hot:['Có vị khét khét. Dùng nước nguội hơn nhé.','Hơi cháy rồi. Lần sau dùng nước khoảng 80°C nha.','Nước nóng quá nên matcha bị đắng rồi.'],
  off:['Chưa đúng ý mình lắm.','Uống được, nhưng chưa phải matcha ngon nhất.','Cần cân bằng hơn chút. Thử khoảng 3 g matcha, 100 ml nước, 100 ml sữa nhé.'],
  clash:['Các vị đang cãi nhau trong ly nè.','Ừm, sự kết hợp này làm mình bối rối.','Mấy vị này không hợp nhau lắm.'],
  busy:['Nhiều vị quá! Lần sau làm đơn giản hơn nhé.','Ly này nhiều thứ quá rồi.','Chọn một hai vị thôi để chúng tỏa sáng nha.'],
  pairs:['Các vị hợp nhau ghê!','Sự kết hợp dễ thương quá.','Matcha với vị này đúng là một cặp trời sinh.'],
  needsweet:['Hơi đắng nè. Thêm chút ngọt sẽ ngon hơn.','Đậm và đắng. Lần sau thêm siro nhé.','Vị đắng cần chút ngọt để cân bằng nha.'],
  toosweet:['Ngọt hơi quá so với matcha này.','Vị ngọt lấn át mất matcha rồi.','Bớt siro một chút nhé, ngọt quá.']
});

Object.assign(VI.ui, {
  'Full screen':'Toàn màn hình', 'Exit full screen':'Thoát toàn màn hình',
  'Please rotate your device to play':'Xoay ngang điện thoại để chơi nhé',
  'Matcha Game plays best sideways (landscape).':'Matcha Game chơi đẹp nhất khi xoay ngang màn hình.',
  'Full screen is not available in this browser. On iPhone: tap Share, then Add to Home Screen, and open the game from there.':'Trình duyệt này chưa hỗ trợ toàn màn hình. Trên iPhone: bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó nhé.',
  'Tip: turn your phone sideways to play.':'Mẹo: xoay ngang điện thoại để chơi nhé.'
});

Object.assign(VI.ui, {
  'Language':'Ngôn ngữ', 'Open the matcha box':'Mở hộp matcha',
  '{name} enjoyed it!':'{name} thích lắm nè!', '{name} thinks it is okay.':'{name} thấy cũng ổn.', '{name} is not impressed.':'{name} chưa ưng lắm.'
});
Object.assign(VI.foams, {
  whipcream:{name:'Kem tươi', short:'Kem tươi', tag:'nhẹ xốp, xoáy cao'},
  matchawhip:{name:'Kem tươi matcha', short:'Kem matcha', tag:'xanh mát, mềm mịn'},
  strawwhip:{name:'Kem tươi dâu', short:'Kem dâu', tag:'hồng xinh, vị dâu'},
  chocwhip:{name:'Kem tươi sô-cô-la', short:'Kem sô-cô-la', tag:'thơm cacao'},
  honeywhip:{name:'Kem tươi mật ong', short:'Kem mật ong', tag:'vàng óng, thơm ngọt'}
});

/* ===== menu-inspired drinks, finished menu card, zoom labels ===== */
Object.assign(VI.ui, {
  'Zoom in':'Phóng to', 'Zoom out':'Thu nhỏ', 'Real drink!':'Món thật!', 'New real drink!':'Món thật mới!', 'Made with':'Làm từ', 'Menu price':'Giá trong thực đơn',
  'Traditional':'Truyền thống', 'Classic':'Cổ điển', 'Trending':'Đang hot', 'Cafe menu':'Thực đơn quán', 'Cafe':'Thực đơn quán',
  'Whisked thin tea: just matcha and hot water, silky and bright.':'Trà matcha loãng đánh bằng chổi tre: chỉ có matcha và nước nóng, mịn và tươi.',
  'Thick, glossy ceremonial tea. Rich, sweet and deep green.':'Trà đặc theo nghi lễ, óng ánh. Đậm đà, ngọt hậu, xanh thẫm.',
  'A small, strong concentrate of whisked matcha.':'Một ly nhỏ matcha đậm đặc, đánh thật mịn.',
  'Steamed milk and whisked matcha. Warm and cozy.':'Sữa nóng và matcha đánh mịn. Ấm áp, dễ chịu.',
  'Cold milk over ice with whisked matcha poured on top.':'Sữa lạnh với đá, rót matcha đánh mịn lên trên.',
  'A matcha latte with one sweet syrup.':'Latte matcha với một loại siro ngọt.',
  'Matcha latte with a shot of espresso floating on top.':'Latte matcha với một shot espresso nổi bên trên.',
  'Whisked matcha over bubbly tonic and ice. Bright and zingy.':'Matcha đánh mịn rót lên tonic sủi bọt và đá. Tươi mát, sảng khoái.',
  'In-house strawberry puree, cold milk and matcha, finished with strawberry cream.':'Dâu xay tự làm, sữa lạnh và matcha, phủ thêm kem dâu.',
  'Purple yam syrup, milk and matcha under ube cold foam.':'Siro khoai môn tím, sữa và matcha, phủ lớp bọt lạnh khoai môn.',
  'Bergamot Earl Grey with matcha and a soft Earl Grey cream.':'Earl Grey thơm cam bergamot với matcha và lớp kem Earl Grey mềm.',
  'Golden honey, milk and matcha with a cinnamon stick.':'Mật ong vàng, sữa và matcha, thêm một thanh quế.',
  'A floating cloud of cream on top of iced matcha.':'Một đám mây kem bồng bềnh trên ly matcha đá.',
  'Coconut milk or water with matcha and toasted coconut.':'Sữa hoặc nước dừa với matcha và dừa nướng.',
  'Pistachio sauce, matcha and chocolate cream, finished with crushed pistachio.':'Sốt hạt dẻ cười, matcha và kem sô-cô-la, rắc hạt dẻ cười nghiền.',
  'Fresh watermelon juice and sparkling water, topped with matcha.':'Nước dưa hấu tươi và nước có ga, phủ matcha bên trên.',
  'Mango, tonic and matcha. Tropical and fizzy.':'Xoài, tonic và matcha. Nhiệt đới và sủi bọt.',
  'Tart lemonade over ice with matcha swirling on top.':'Nước chanh chua thanh với đá, matcha xoáy nhẹ bên trên.',
  'Fresh orange juice and ice with a matcha float.':'Nước cam tươi và đá, matcha nổi nhẹ bên trên.',
  'A hot tea with yuzu, ginger honey and matcha. Bright and warming.':'Trà nóng với yuzu, mật ong gừng và matcha. Tươi sáng, ấm bụng.',
  'A scoop of soft-serve floating on iced matcha.':'Một viên kem mềm nổi trên ly matcha đá.',
  'Matcha latte with whipped cream and chocolate cookie crumbs.':'Latte matcha với kem tươi và vụn bánh quy sô-cô-la.',
  'Icy blended matcha with a tall swirl of whipped cream.':'Matcha đá xay mát lạnh với một vòng kem tươi cao xoáy.',
  'Brown sugar syrup, boba pearls, milk and matcha.':'Siro đường nâu, trân châu, sữa và matcha.',
  'Brown sugar streaks, cold milk and cold-whisked matcha.':'Những vệt đường nâu, sữa lạnh và matcha đánh lạnh.',
  'Cold-whisked matcha with in-house mango puree.':'Matcha đánh lạnh với xoài xay tự làm.',
  'Homemade blueberry puree, milk and matcha.':'Việt quất xay tự làm, sữa và matcha.',
  'Roasted black sesame, milk and matcha.':'Mè đen rang, sữa và matcha.',
  'Roasty hojicha with milk and matcha.':'Hojicha rang thơm với sữa và matcha.',
  'Soft floral lavender, milk and matcha.':'Oải hương dịu nhẹ, sữa và matcha.',
  'Creamy banana, milk and matcha with a crunchy banana chip.':'Chuối béo ngậy, sữa và matcha, thêm lát chuối chiên giòn.',
  'Plain matcha with creamy oat milk.':'Matcha nguyên bản với sữa yến mạch béo nhẹ.',
  'Nutty pistachio, milk and matcha with crushed pistachio.':'Hạt dẻ cười bùi béo, sữa và matcha, rắc hạt dẻ cười nghiền.',
  'watermelon juice':'nước dưa hấu', 'sparkling water':'nước có ga', 'lemonade':'nước chanh', 'orange juice':'nước cam', 'yuzu':'yuzu', 'ginger honey':'mật ong gừng',
  'soft-serve on top':'kem mềm ở trên', 'whipped cream':'kem tươi', 'whipped cream on top':'kem tươi ở trên', 'lots of ice':'nhiều đá', 'chocolate cookie crumbs':'vụn bánh quy sô-cô-la',
  'boba':'trân châu', 'brown sugar':'đường nâu', 'mango':'xoài', 'blueberry':'việt quất', 'black sesame':'mè đen', 'hojicha':'hojicha', 'lavender':'oải hương', 'banana':'chuối', 'pistachio':'hạt dẻ cười', 'oat milk':'sữa yến mạch'
});
Object.assign(VI.recipes, {
  watermelon:{name:'Matcha dưa hấu có ga', hint:'dưa hấu + nước có ga + matcha'},
  mangotonic:{name:'Matcha tonic xoài', hint:'tonic + xoài + matcha, không sữa'},
  lemonade:{name:'Matcha chanh', hint:'matcha rót lên nước chanh và đá'},
  orange:{name:'Matcha cam', hint:'matcha rót lên nước cam và đá'},
  yuzuginger:{name:'Trà matcha yuzu gừng', hint:'trà nóng với yuzu và mật ong gừng'},
  float:{name:'Matcha float kem lạnh', hint:'kem mềm nổi trên matcha đá'},
  oreo:{name:'Matcha bánh quy kem', hint:'kem tươi + vụn bánh quy sô-cô-la'},
  frappe:{name:'Matcha đá xay (frappé)', hint:'đá xay mát lạnh, phủ kem tươi'},
  bobalatte:{name:'Latte matcha đường nâu trân châu', hint:'đường nâu + trân châu + sữa'},
  brownsugar:{name:'Latte matcha đường nâu', hint:'siro đường nâu + sữa + matcha'},
  mango:{name:'Latte matcha xoài', hint:'xoài xay + sữa + matcha'},
  blueberry:{name:'Latte matcha việt quất', hint:'việt quất xay + sữa + matcha'},
  sesame:{name:'Latte matcha mè đen', hint:'mè đen + sữa + matcha'},
  hojicha:{name:'Latte matcha hojicha', hint:'hojicha rang + sữa + matcha'},
  lavender:{name:'Latte matcha oải hương', hint:'oải hương + sữa + matcha'},
  banana:{name:'Latte matcha chuối', hint:'chuối + sữa + matcha'},
  oatlatte:{name:'Latte matcha sữa yến mạch', hint:'matcha nguyên bản với sữa yến mạch'},
  pistachio:{name:'Latte matcha hạt dẻ cười', hint:'hạt dẻ cười + sữa + matcha'}
});
Object.assign(VI.extras, {
  lemonade:{name:'Nước chanh', short:'Nước chanh', tag:'chua thanh, tươi mát'}, orangejuice:{name:'Nước cam', short:'Nước cam', tag:'cam ngọt thanh'},
  watermelon:{name:'Nước dưa hấu', short:'Dưa hấu', tag:'tươi mát, mọng nước'}, sparkling:{name:'Nước có ga', short:'Nước có ga', tag:'sủi bọt, trong trẻo'}
});
Object.assign(VI.foams, {
  softserve:{name:'Kem mềm vani', short:'Kem mềm vani', tag:'lạnh, béo mịn, xoáy cao'}, matchaserve:{name:'Kem mềm matcha', short:'Kem mềm matcha', tag:'xanh mát, béo mịn'}
});

Object.assign(VI.recipeChecks, {'watermelon juice':'nước dưa hấu','sparkling water':'nước có ga','lemonade':'nước chanh','orange juice':'nước cam','yuzu':'yuzu','ginger honey':'mật ong gừng','soft-serve on top':'kem mềm ở trên','whipped cream':'kem tươi','whipped cream on top':'kem tươi ở trên','lots of ice':'nhiều đá','chocolate cookie crumbs':'vụn bánh quy sô-cô-la','boba':'trân châu','brown sugar':'đường nâu','mango':'xoài','blueberry':'việt quất','black sesame':'mè đen','hojicha':'hojicha','lavender':'oải hương','banana':'chuối','pistachio':'hạt dẻ cười','oat milk':'sữa yến mạch'});

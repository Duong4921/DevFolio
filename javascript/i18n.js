/* Da ngon ngu VI / EN. Chuoi duoc sinh tu index.html (data-i18n, data-i18n-attrs). */
(function () {
  'use strict';
  var DICT = {
 "t001": {
  "en": "Hi, I'm",
  "vi": "Xin chào, mình là"
 },
 "t002": {
  "en": "Dev Projects",
  "vi": "Dự án Dev"
 },
 "t003": {
  "en": "View CV",
  "vi": "Xem CV"
 },
 "t004": {
  "vi": "Dự án Game Dev",
  "en": "Game Dev Projects"
 },
 "t005": {
  "vi": "6 Sản phẩm",
  "en": "6 Products"
 },
 "t006": {
  "vi": "Kiểm thử & QA",
  "en": "Testing & QA"
 },
 "t007": {
  "vi": "2 Dự án",
  "en": "2 Projects"
 },
 "t008": {
  "vi": "Lập trình các mini-game chơi thử (Playable Ads) trên nền tảng <strong>Cocos Creator</strong> (HTML5/TypeScript) cho chiến dịch Marketing/UA. Toàn bộ đồ họa, âm thanh và engine được tối ưu đóng gói gọn trong <strong>một file HTML duy nhất &lt; 5MB</strong> tương thích mượt mà màn hình dọc &amp; ngang.",
  "en": "Built playable-ad mini-games (Playable Ads) on <strong>Cocos Creator</strong> (HTML5/TypeScript) for Marketing/UA campaigns. All graphics, audio and the engine are optimized and packed into <strong>a single HTML file &lt; 5MB</strong> that runs smoothly in both portrait &amp; landscape."
 },
 "t009": {
  "en": "Play Playable Ad",
  "vi": "Chơi thử Playable Ad"
 },
 "a001": {
  "vi": "Xem chi tiết & 4 biến thể",
  "en": "View details & 4 variants"
 },
 "a002": {
  "vi": "Rút gọn",
  "en": "Show less"
 },
 "t010": {
  "vi": "<strong>Phạm vi đảm nhận:</strong> Trực tiếp phát triển các bản <strong>Playable Ads</strong> cho chiến dịch User Acquisition, <em>không phải phát triển game gốc</em>. Game gốc là <strong>Danger Dungeon</strong> phát hành trên Google Play.",
  "en": "<strong>Scope of work:</strong> Directly developed the <strong>Playable Ads</strong> builds for the User Acquisition campaign, <em>not the original game</em>. The original game is <strong>Danger Dungeon</strong>, released on Google Play."
 },
 "a003": {
  "vi": "Xem game gốc Danger Dungeon trên Google Play",
  "en": "View the original game Danger Dungeon on Google Play"
 },
 "t011": {
  "vi": "Game Gốc (Google Play)",
  "en": "Original Game (Google Play)"
 },
 "t012": {
  "vi": "4 Biến thể Playable Ads đã trực tiếp thực hiện:",
  "en": "4 Playable Ads variants I built directly:"
 },
 "a004": {
  "vi": "Chơi biến thể Survival (Warrior)",
  "en": "Play the Survival (Warrior) variant"
 },
 "a005": {
  "vi": "Chơi biến thể Defend the Treasure",
  "en": "Play the Defend the Treasure variant"
 },
 "a006": {
  "vi": "Chơi biến thể Ranger vs Spider Boss",
  "en": "Play the Ranger vs Spider Boss variant"
 },
 "a007": {
  "vi": "Chơi biến thể Ranger vs Lich Boss",
  "en": "Play the Ranger vs Lich Boss variant"
 },
 "t013": {
  "vi": "Có bản demo chơi trực tiếp",
  "en": "Playable demo available"
 },
 "a008": {
  "vi": "Ảnh chụp màn hình Playable Ad 1",
  "en": "Playable Ad screenshot 1"
 },
 "a009": {
  "vi": "Ảnh chụp màn hình Playable Ad 2",
  "en": "Playable Ad screenshot 2"
 },
 "a010": {
  "vi": "Ảnh chụp màn hình Playable Ad 3",
  "en": "Playable Ad screenshot 3"
 },
 "a011": {
  "vi": "Ảnh chụp màn hình Playable Ad 4",
  "en": "Playable Ad screenshot 4"
 },
 "a012": {
  "vi": "Ảnh chụp màn hình Playable Ad 5",
  "en": "Playable Ad screenshot 5"
 },
 "a013": {
  "vi": "Ảnh chụp màn hình Playable Ad 6",
  "en": "Playable Ad screenshot 6"
 },
 "a014": {
  "vi": "Ảnh chụp màn hình Playable Ad 7",
  "en": "Playable Ad screenshot 7"
 },
 "t014": {
  "vi": "Biến game chiến thuật – triều đại trên mobile (Unity client + ASP.NET backend) vốn chỉ chơi online thành <strong>bản offline chơi một mình</strong>. Xây <strong>router API cục bộ</strong> thay server, <strong>port engine chiến đấu</strong> (78 file, ~4.300 dòng) sang Unity C#, và làm cho mọi chế độ chơi chạy bằng save JSON local.",
  "en": "Turned an online-only mobile strategy / dynasty game (Unity client + ASP.NET backend) into a <strong>single-player offline version</strong>. Built a <strong>local API router</strong> to replace the server, <strong>ported the battle engine</strong> (78 files, ~4,300 lines) to Unity C#, and made every game mode run on local JSON saves."
 },
 "a015": {
  "vi": "Xem game gốc trên Google Play",
  "en": "View the original game on Google Play"
 },
 "a016": {
  "vi": "Xem gameplay trên YouTube",
  "en": "Watch gameplay on YouTube"
 },
 "t015": {
  "en": "Xem Gameplay",
  "vi": "Watch Gameplay"
 },
 "a017": {
  "vi": "Xem chi tiết đảm nhận",
  "en": "View my role details"
 },
 "t016": {
  "vi": "<strong>Phạm vi đảm nhận:</strong> Nhóm 2 người. Phụ trách <strong>lập trình gameplay &amp; tích hợp client</strong> (router API, engine chiến đấu, các chế độ chơi). Người còn lại làm tầng dữ liệu (phòng, nhân vật, tiền tệ, nhiệm vụ, cửa hàng).",
  "en": "<strong>Scope of work:</strong> Team of 2. Responsible for <strong>gameplay programming &amp; client integration</strong> (API router, battle engine, game modes). The other developer built the data layer (rooms, characters, currency, quests, shop)."
 },
 "t017": {
  "vi": "Local API Router &amp; đăng nhập offline",
  "en": "Local API Router &amp; offline login"
 },
 "t018": {
  "vi": "Chặn mọi HTTP call của client và trả lời ngay trong process với đúng JSON envelope của server cũ. Thay đăng nhập online bằng đăng nhập offline một chạm, không phụ thuộc Firebase/Telegram.",
  "en": "Intercepts every HTTP call from the client and answers it in-process with the exact JSON envelope of the old server. Replaced online login with one-tap offline login, with no dependency on Firebase/Telegram."
 },
 "t019": {
  "vi": "Port engine chiến đấu &amp; bot AI",
  "en": "Battle engine port &amp; AI bots"
 },
 "t020": {
  "vi": "Port 78 file mô phỏng chiến đấu của server sang Unity C# (seeded RNG, skill, effect) và xây bot factory tạo đối thủ AI cân bằng.",
  "en": "Ported 78 files of the server battle simulation to Unity C# (seeded RNG, skills, effects) and built a bot factory that creates balanced AI opponents."
 },
 "t021": {
  "vi": "Các chế độ chơi &amp; kinh tế offline",
  "en": "Game modes &amp; offline economy"
 },
 "t022": {
  "vi": "Journey (sự kiện, boss, auto-attack, phần thưởng), Trial &amp; King Trial (tháp, quét tầng, bảng xếp hạng với 60 đối thủ AI), xếp hạng mùa giải kiểu Elo, cùng Gacha, chợ đen, minigame, nhiệm vụ, sự kiện 7 ngày, nâng skill.",
  "en": "Journey (events, boss, auto-attack, rewards), Trial &amp; King Trial (tower, floor sweep, ranked ladder with 60 AI rivals), Elo-style season ranking, plus Gacha, black market, minigames, quests, 7-day events and skill upgrades."
 },
 "t023": {
  "vi": "Công cụ &amp; sửa lỗi khi chơi thật",
  "en": "Tooling &amp; bugs found by real play"
 },
 "t024": {
  "vi": "Bảng cheat trong game, smoke test trong Editor và tự động chơi bằng click chuột giả lập từ tài khoản trắng. Phát hiện và sửa các lỗi như tab bị khóa vĩnh viễn, Auto-journey lỗi JSON (<code>64800.0</code> vs <code>64800</code>), tutorial kẹt; dọn console từ 22 lỗi về 0.",
  "en": "In-game cheat panel, Editor smoke tests, and automated play with simulated mouse clicks from a blank account. Found and fixed bugs such as permanently locked tabs, Auto-journey JSON errors (<code>64800.0</code> vs <code>64800</code>) and stuck tutorials; cleaned the console from 22 errors to 0."
 },
 "a018": {
  "vi": "Journey: màn hình chính",
  "en": "Journey: home screen"
 },
 "a019": {
  "vi": "Trận chiến (Battle)",
  "en": "Battle"
 },
 "a020": {
  "vi": "Sự kiện Journey",
  "en": "Journey event"
 },
 "a021": {
  "vi": "Chiến thắng & phần thưởng",
  "en": "Victory & rewards"
 },
 "a022": {
  "vi": "Phần thưởng offline",
  "en": "Offline rewards"
 },
 "a023": {
  "vi": "Mở khóa danh hiệu",
  "en": "Title unlocked"
 },
 "a024": {
  "vi": "Lâu đài (Castle)",
  "en": "Castle"
 },
 "a025": {
  "vi": "Lãnh thổ (Lands)",
  "en": "Lands"
 },
 "a026": {
  "vi": "Cửa hàng: nhân vật",
  "en": "Shop: characters"
 },
 "a027": {
  "vi": "Cửa hàng: rương Gacha",
  "en": "Shop: Gacha chests"
 },
 "a028": {
  "vi": "Chợ đen",
  "en": "Black market"
 },
 "a029": {
  "vi": "Trial: tháp thử thách",
  "en": "Trial: challenge tower"
 },
 "t025": {
  "vi": "Game gốc của",
  "en": "Original game by"
 },
 "t026": {
  "vi": "• Đảm nhận:",
  "en": "• My part:"
 },
 "t027": {
  "vi": "Lập trình 2 tính năng",
  "en": "Programmed 2 features"
 },
 "t028": {
  "vi": "Game mobile arcade không gian của studio <strong>SKYBULL</strong> (10.000+ lượt tải). Em tham gia với vai trò <strong>Feature Developer</strong>, trực tiếp lập trình 2 tính năng trọng tâm: <strong>Bộ sưu tập thiên thể</strong> và <strong>Cơ chế hồi sinh tại chỗ</strong>, tối ưu hóa Physics đạt 60 FPS mượt mà.",
  "en": "Space arcade mobile game by studio <strong>SKYBULL</strong> (10,000+ downloads). I joined as a <strong>Feature Developer</strong>, directly programming 2 key features: the <strong>Celestial Collection</strong> and the <strong>In-place Revive mechanic</strong>, and optimizing Physics to a smooth 60 FPS."
 },
 "a030": {
  "vi": "Xem game gốc trên App Store",
  "en": "View the original game on the App Store"
 },
 "a031": {
  "vi": "Xem chi tiết 2 tính năng",
  "en": "View details of 2 features"
 },
 "t029": {
  "vi": "<strong>Làm rõ phạm vi đảm nhận:</strong> Game gốc do Studio <strong>SKYBULL</strong> phát triển và phát hành. Em tham gia lập trình 2 tính năng mở rộng bên dưới:",
  "en": "<strong>Scope clarification:</strong> The original game was developed and published by studio <strong>SKYBULL</strong>. I programmed the 2 extension features below:"
 },
 "t030": {
  "vi": "Hệ thống Bộ sưu tập Thiên thể (Cosmic Collection)",
  "en": "Celestial Collection system (Cosmic Collection)"
 },
 "t031": {
  "vi": "Xây dựng tính năng phân loại và mở khóa các thiên thể (Hành tinh, Ngôi sao, Vũ trụ) theo đánh giá sao, đồng bộ tiến trình khám phá và cơ chế trả thưởng tiền tệ trên giao diện.",
  "en": "Built the feature that classifies and unlocks celestial bodies (Planets, Stars, Universe) by star rating, syncs discovery progress, and handles currency rewards in the UI."
 },
 "t032": {
  "vi": "Cơ chế Hồi sinh tại chỗ (Second Chance)",
  "en": "In-place Revive mechanic (Second Chance)"
 },
 "t033": {
  "vi": "Lập trình cơ chế 2 mạng: cho phép tàu hồi sinh tức thì ngay tại điểm va chạm kèm khiên bất tử tạm thời, bảo toàn vệ tinh bay quanh và giữ liền mạch nhịp độ trận đấu.",
  "en": "Programmed a 2-lives mechanic: the ship instantly respawns at the point of collision with temporary invincibility, keeping its orbiting satellites and the match pacing seamless."
 },
 "a032": {
  "vi": "Tiến hóa & Nâng cấp: Level 100 vs Level 1000",
  "en": "Evolution & Upgrades: Level 100 vs Level 1000"
 },
 "a033": {
  "vi": "Hành tinh sự sống (Life Planet)",
  "en": "Life Planet"
 },
 "a034": {
  "vi": "Hố đen vũ trụ (Black Hole)",
  "en": "Black Hole"
 },
 "a035": {
  "vi": "Video Gameplay trên iOS/Android",
  "en": "Gameplay video on iOS/Android"
 },
 "t034": {
  "vi": "Game Tower Defense thực tế ảo (VR) mang đậm văn hóa Việt Nam, làm bằng <strong>Unity 6 (URP)</strong> cho Meta Quest 2/3/3S và hỗ trợ PCVR qua SteamVR. Gồm <strong>4 màn</strong> theo lễ hội, điều khiển hoàn toàn bằng <strong>hand tracking</strong>.",
  "en": "A virtual reality (VR) Tower Defense game steeped in Vietnamese culture, built with <strong>Unity 6 (URP)</strong> for Meta Quest 2/3/3S with PCVR support through SteamVR. <strong>4 levels</strong> themed on festivals, controlled entirely through <strong>hand tracking</strong>."
 },
 "t035": {
  "en": "Source Code",
  "vi": "Mã nguồn"
 },
 "a036": {
  "vi": "Xem chi tiết gameplay",
  "en": "View gameplay details"
 },
 "t036": {
  "vi": "Điều khiển bằng tay &amp; 7 binh khí",
  "en": "Hand controls &amp; 7 weapons"
 },
 "t037": {
  "vi": "Binh khí kích hoạt bằng cử chỉ tay (vung roi tre, vỗ trống đồng, kiếm quyết, chụm ngón), nhận diện qua vận tốc tay và độ cong khớp ngón.",
  "en": "Weapons are triggered by hand gestures (swinging the bamboo staff, striking the bronze drum, sword sign, pinch), recognized from hand velocity and finger-joint curl."
 },
 "t038": {
  "vi": "Hệ thẻ buff / debuff",
  "en": "Buff / debuff card system"
 },
 "t039": {
  "vi": "Trước mỗi wave, người chơi chọn 1 trong 3 thẻ ngẫu nhiên (từ 8 thẻ) để định hình chiến thuật. Dữ liệu thẻ thiết kế bằng ScriptableObject.",
  "en": "Before each wave, the player picks 1 of 3 random cards (from 8) to shape their strategy. Card data is designed with ScriptableObjects."
 },
 "t040": {
  "vi": "Tháp, quái &amp; Boss",
  "en": "Towers, enemies &amp; Bosses"
 },
 "t041": {
  "vi": "5 loại tháp (Quân Linh, Mẫu Liễu Hạnh, Sơn Tinh, Chử Đồng Tử, Hưng Đạo Đại Vương), 5 loại quái và 4 Boss có cơ chế riêng.",
  "en": "5 tower types (Quân Linh, Mẫu Liễu Hạnh, Sơn Tinh, Chử Đồng Tử, Hưng Đạo Đại Vương), 5 enemy types and 4 Bosses with their own mechanics."
 },
 "a037": {
  "vi": "Chiến đấu với Boss",
  "en": "Boss fight"
 },
 "a038": {
  "vi": "Full Gameplay (bản mới nhất)",
  "en": "Full Gameplay (latest version)"
 },
 "a039": {
  "vi": "Hệ thống thẻ bài Debuff",
  "en": "Debuff card system"
 },
 "a040": {
  "vi": "Menu chính",
  "en": "Main menu"
 },
 "a041": {
  "vi": "Đường đi caro",
  "en": "Checkered lane"
 },
 "a042": {
  "vi": "Bản đồ Rằm Tháng 7",
  "en": "Full Moon of the 7th Month map"
 },
 "t042": {
  "vi": "Game mobile Hybrid-casual (Farm Simulation kết hợp Block Puzzle) trong team <strong>6 thành viên</strong>. Xây dựng <strong>Core Data Layer</strong> (SQLite &amp; RAM Cache) và <strong>Custom Editor Tools</strong>.",
  "en": "Hybrid-casual mobile game (Farm Simulation meets Block Puzzle) in a team of <strong>6 members</strong>. Built the <strong>Core Data Layer</strong> (SQLite &amp; RAM Cache) and <strong>Custom Editor Tools</strong>."
 },
 "a043": {
  "vi": "Xem chi tiết kỹ thuật",
  "en": "View technical details"
 },
 "t043": {
  "vi": "SQLite &amp; RAM Cache giúp tối ưu tốc độ truy xuất dữ liệu.",
  "en": "SQLite &amp; RAM Cache to speed up data access."
 },
 "t044": {
  "vi": "Database Viewer và AutoSetup để tự động hóa quy trình thiết lập data cho cả team.",
  "en": "Database Viewer and AutoSetup to automate the data setup workflow for the whole team."
 },
 "t045": {
  "vi": "Phiêu lưu hành động 2D/3D • Unity / C#",
  "en": "2D/3D Action Adventure • Unity / C#"
 },
 "t046": {
  "vi": "Game phiêu lưu hành động 2D/3D: khám phá đại dương, né tránh quái vật, thu thập kho báu và nâng cấp chỉ số.",
  "en": "2D/3D action-adventure game: explore the ocean, dodge monsters, collect treasure and upgrade stats."
 },
 "t047": {
  "vi": "Thiết kế Level",
  "en": "Level design"
 },
 "t048": {
  "vi": "Tập trung vào thiết kế Level và hệ thống sinh quái (Spawning System).",
  "en": "Focused on level design and the enemy spawning system (Spawning System)."
 },
 "t049": {
  "vi": "Vật lý 2D/3D",
  "en": "2D/3D Physics"
 },
 "t050": {
  "vi": "Xử lý tương tác vật lý 2D/3D.",
  "en": "Handling 2D/3D physics interactions."
 },
 "t051": {
  "vi": "AI bằng State Machine",
  "en": "State Machine AI"
 },
 "t052": {
  "vi": "Lập trình AI bằng State Machine (FSM).",
  "en": "AI programmed with a State Machine (FSM)."
 },
 "t053": {
  "vi": "Kinh nghiệm kiểm thử thực tế và phân tích chuyên sâu: Kiểm thử tính năng nội bộ (Internal Feature QA) với Cheat/Debug Tools đến nghiên cứu tâm lý mua sắm, bóc tách Paywall & Monetization trên thị trường game mobile quốc tế.",
  "en": "Hands-on testing experience and in-depth analysis: from internal Feature QA with Cheat/Debug Tools to studying shopping psychology and breaking down Paywalls & Monetization in the international mobile game market."
 },
 "t054": {
  "vi": "Playtest 14 Ngày: Offer & Paywall Analysis",
  "en": "14-Day Playtest: Offer & Paywall Analysis"
 },
 "t055": {
  "vi": "Dự án nghiên cứu & phân tích chuyên sâu hệ thống kinh tế trong game (Game Economy & Monetization) dành cho người chơi F2P. Đóng vai người chơi thuần miễn phí, trải nghiệm 1 tiếng mỗi ngày liên tục trong 14 ngày trên store quốc tế.",
  "en": "An in-depth research and analysis project on in-game economy systems (Game Economy & Monetization) for F2P players. Playing as a purely free player, 1 hour a day for 14 consecutive days on the international store."
 },
 "t056": {
  "vi": "<strong>Đóng vai Free User:</strong> Trải nghiệm thực tế hành trình tân thủ (FTUE) và đo lường độ khó lũy tiến mà không nạp tiền.",
  "en": "<strong>Playing as a Free User:</strong> Experienced the real new-player journey (FTUE) and measured progressive difficulty without spending any money."
 },
 "t057": {
  "vi": "<strong>Bóc tách Paywall:</strong> Xác định chính xác các điểm nghẽn tài nguyên và độ khó nhảy vọt buộc người chơi phải nạp tiền để vượt qua.",
  "en": "<strong>Breaking down the Paywall:</strong> Pinpointed the resource bottlenecks and difficulty spikes that force players to spend money to progress."
 },
 "t058": {
  "vi": "<strong>Phân tích Tâm lý Ưu đãi:</strong> Giải mã cơ chế kích hoạt các gói Popup Offers, Flash Sales, Starter Packs và các đòn bẩy tâm lý (FOMO, mỏ neo giá).",
  "en": "<strong>Offer psychology analysis:</strong> Decoded how Popup Offers, Flash Sales, Starter Packs and psychological levers (FOMO, price anchoring) are triggered."
 },
 "t059": {
  "vi": "<strong>Tài liệu hóa dữ liệu:</strong> Chụp kho dữ liệu ảnh Shop/Offers lưu trữ Google Drive, cập nhật báo cáo hàng ngày vào bảng tính Google Sheets gồm 3 tab chuyên biệt.",
  "en": "<strong>Documenting the data:</strong> Captured Shop/Offers screenshots stored on Google Drive and logged daily reports into a Google Sheets workbook with 3 dedicated tabs."
 },
 "t060": {
  "vi": "Kiểm thử các tính năng mới trên bản build thử nghiệm nội bộ trước khi release: Hệ thống nhiệm vụ mùa giải (Season Pass), Sự kiện năm mới (New Year Event), cơ chế Biến hình nhân vật và luồng thanh toán Sandbox.",
  "en": "Tested new features on an internal pre-release build: the Season Pass quest system, the New Year Event, the Character Transform mechanic and the Sandbox payment flow."
 },
 "t061": {
  "vi": "<strong>Kiểm soát môi trường qua Cheat Panel:</strong> Thực hiện Clear Local Data & Cloud Save, reset tiến trình, kích hoạt kill counter (100 kills) để mở khóa hệ thống Quest.",
  "en": "<strong>Controlling the environment via Cheat Panel:</strong> Cleared Local Data & Cloud Save, reset progress, and triggered the kill counter (100 kills) to unlock the Quest system."
 },
 "t062": {
  "vi": "<strong>Kiểm thử Season Pass (Ch 1-6):</strong> Kiểm tra độ cân bằng nhiệm vụ và luồng thưởng từ Season 1 đến Season 3 theo chu kỳ 7 form báo cáo hàng ngày.",
  "en": "<strong>Season Pass testing (Ch 1-6):</strong> Checked quest balance and the reward flow from Season 1 to Season 3 over a 7-day daily report cycle."
 },
 "t063": {
  "vi": "<strong>Character Transform & New Year:</strong> Đánh giá cơ chế biến thân trong giao tranh và tính ổn định của các nội dung sự kiện Tết.",
  "en": "<strong>Character Transform & New Year:</strong> Evaluated the transformation mechanic in combat and the stability of the Tet event content."
 },
 "t064": {
  "vi": "<strong>Xác minh Luồng IAP & Phối hợp Dev:</strong> Nhập mã test code (10ku) mua thử nghiệm gói VIP và No-Ads qua cổng Aghanim; phối hợp cùng Lead GD và Tech Lead tái hiện và xác nhận lỗi kết nối mạng.",
  "en": "<strong>IAP flow verification & Dev collaboration:</strong> Entered a test code (10ku) to trial-purchase the VIP and No-Ads packs through the Aghanim gateway; worked with the Lead GD and Tech Lead to reproduce and confirm a network connection error."
 },
 "a044": {
  "vi": "Chuyển chế độ Mobile (9:16) / Màn hình rộng (16:9)",
  "en": "Switch between Mobile (9:16) / Widescreen (16:9)"
 },
 "a045": {
  "vi": "Mở toàn màn hình trong tab mới",
  "en": "Open fullscreen in a new tab"
 },
 "t065": {
  "vi": "Mở tab mới",
  "en": "Open in new tab"
 },
 "a046": {
  "vi": "Đóng (ESC)",
  "en": "Close (ESC)"
 },
 "t066": {
  "vi": "Đang tải Cocos Creator Engine...",
  "en": "Loading Cocos Creator Engine..."
 },
 "t067": {
  "vi": "<strong>Hướng dẫn:</strong> Kéo giữ chuột/chạm và vuốt để điều khiển nhân vật né đòn & tấn công. Bấm các tab phía trên để đổi sang biến thể khác!",
  "en": "<strong>How to play:</strong> Hold the mouse / touch and swipe to control your character, dodge attacks and strike back. Use the tabs above to switch to another variant!"
 },
 "t068": {
  "vi": "Liên hệ",
  "en": "Contact"
 },
 "t069": {
  "vi": "Nhắn tin cho mình",
  "en": "Message me"
 },
 "a047": {
  "vi": "Tải CV (PDF)",
  "en": "Download CV (PDF)"
 },
 "t070": {
  "vi": "Tải CV (PDF)",
  "en": "Download CV (PDF)"
 },
 "nav_down": {
  "vi": "Cuộn xuống",
  "en": "Scroll down"
 },
 "nav_up": {
  "vi": "Cuộn lên",
  "en": "Scroll up"
 },
 "nav_down_aria": {
  "vi": "Xuống slide tiếp theo",
  "en": "Next slide"
 },
 "ev_vr": {
  "vi": "Trưng bày quảng bá tại “Sắc màu Văn hóa Việt Nam” 2026 · Hưng Yên, 22/11/2026",
  "en": "Showcased at “Colors of Vietnamese Culture” 2026 · Hung Yen, 22 Nov 2026"
 },
 "ev_vr_title": {
  "vi": "Bài viết về chương trình (Bộ VHTTDL)",
  "en": "Article about the event (Ministry of Culture, Sports and Tourism, in Vietnamese)"
 },
 "ev_vr_more": {
  "vi": "Xem bài viết",
  "en": "Read article"
 },
 "ev_photo": {
  "vi": "Trải nghiệm kính VR tại gian FPT Polytechnic – “Sắc màu Văn hóa Việt Nam” 2026 (Ảnh: Cổng TTĐT Bộ VHTTDL)",
  "en": "Trying the VR headset at the FPT Polytechnic booth – “Colors of Vietnamese Culture” 2026 (Photo: Ministry of Culture, Sports and Tourism portal)"
 },
 "cv_href": {
  "vi": "./assets/Pham-Duc-Duong-DevIntern.pdf",
  "en": "./assets/Pham-Duc-Duong-GameDeveloper-EN.pdf"
 },
 "nav_up_aria": {
  "vi": "Lên slide trước",
  "en": "Previous slide"
 }
};
  var lang = 'vi';
  var KEY = 'portfolio-lang';

  function saved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'vi' || v === 'en' ? v : null;
    } catch (e) { return null; }
  }
  function persist(l) {
    try { localStorage.setItem(KEY, l); } catch (e) { /* bo qua */ }
  }
  function t(k) {
    var e = DICT[k];
    return e ? e[lang] : k;
  }

  function apply() {
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var e = DICT[nodes[i].getAttribute('data-i18n')];
      if (e && e[lang] != null) nodes[i].innerHTML = e[lang];
    }

    var withAttrs = document.querySelectorAll('[data-i18n-attrs]');
    for (var j = 0; j < withAttrs.length; j++) {
      var pairs = withAttrs[j].getAttribute('data-i18n-attrs').split(';');
      for (var p = 0; p < pairs.length; p++) {
        var kv = pairs[p].split('=');
        var d = DICT[kv[1]];
        if (d && d[lang] != null) withAttrs[j].setAttribute(kv[0], d[lang]);
      }
    }

    // Nhan nut "Xem chi tiet / Rut gon" theo trang thai dang mo hay dong
    var btns = document.querySelectorAll('.project-expand-btn');
    for (var b = 0; b < btns.length; b++) {
      var lab = btns[b].querySelector('.btn-label');
      if (!lab) continue;
      lab.textContent = btns[b].classList.contains('is-active')
        ? btns[b].getAttribute('data-less-text')
        : btns[b].getAttribute('data-more-text');
    }

    var toggles = document.querySelectorAll('[data-lang-btn]');
    for (var q = 0; q < toggles.length; q++) {
      var on = toggles[q].getAttribute('data-lang-btn') === lang;
      toggles[q].setAttribute('aria-pressed', on ? 'true' : 'false');
      toggles[q].classList.toggle('is-active', on);
    }

    window.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  function set(l, remember) {
    if (l !== 'vi' && l !== 'en') return;
    lang = l;
    if (remember) persist(l);
    apply();
  }

  window.I18N = {
    t: t,
    apply: apply,
    set: set,
    get lang() { return lang; },
    hasChoice: function () { return saved() !== null; }
  };

  var s = saved();
  if (s) lang = s;
  apply();

  var tg = document.querySelectorAll('[data-lang-btn]');
  for (var x = 0; x < tg.length; x++) {
    tg[x].addEventListener('click', function (ev) {
      set(ev.currentTarget.getAttribute('data-lang-btn'), true);
    });
  }
})();

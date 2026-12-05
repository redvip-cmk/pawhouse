# 🐾 PawHouse · Nhà Chó Mèo

Căn phòng ấm áp có 5 bé chó mèo tự sinh hoạt, cùng máy phát **piano cổ điển** để đọc sách hay học bài.
Web tĩnh HTML/CSS/JS thuần, không thư viện, không file ảnh hay nhạc: mọi thứ vẽ bằng canvas, nhạc tổng hợp bằng Web Audio. Chạy được ngay trên **GitHub Pages**.

## Các bé
| Tên | Loài | Tính cách |
|---|---|---|
| Mướp | mèo mướp cam | ham ăn, mê cuộn len |
| Mun | mèo mun mặc "tuxedo" | lạnh lùng, đêm mới quậy |
| Xám | mèo xám mắt xanh | nhỏ nhất nhà |
| Bơ | cún Shiba đuôi cuộn | mê nhặt bóng |
| Lạc | cún Corgi chân ngắn | tai to, hay vẫy đuôi |

Các bé tự đi dạo, ngồi, liếm lông, vẫy đuôi, chạy loạn, đi ăn khi đói, về ổ ngủ khi mệt hoặc khi trời tối (đồng hồ và cửa sổ theo giờ thật).

## Tương tác
- 🖐️ **Vuốt ve**: bấm vào bé để vuốt ve, bé thả tim, mèo kêu grừ, cún sủa
- 🎾 **Ném bóng**: cún chạy nhặt rồi mang về
- 🔴 **Laser**: rê chuột trên sàn, mèo vồ theo
- 🧶 **Cuộn len**: mèo đánh cuộn len lăn khắp phòng
- 🐟 **Cho ăn**: đổ đầy bát, bé nào đói sẽ chạy tới
- 🕰️ **Ánh sáng** tự động, ngày hoặc đêm · 💡 bật/tắt đèn · 🔈 bật/tắt tiếng kêu
- 📣 **Gọi** bé lại gần · bảng chỉ số 🍖 đói / 😊 vui / ⚡ năng lượng (tự lưu)
- 📖 **Chế độ học**: các bé đi ngủ, phòng dịu lại, nhạc tự bật, hẹn giờ 25 phút, xong có chuông báo

## 🎵 Thư viện nhạc (nút 🎼)
| Tab | Nội dung | Nguồn |
|---|---|---|
| 🎹 **Piano** | 8 bài cổ điển, mỗi bài ~2.5–4.5 phút (lặp có biến tấu): Gymnopédie No.1, Moonlight Sonata I, Prelude in C (Bach), Für Elise, Canon in D, Minuet in G, Ode to Joy, Ah! vous dirai-je Maman | Offline: tác phẩm public domain, bản phối tự soạn, tiếng đàn tổng hợp Web Audio |
| | + Piano online | Audius |
| 🌙 **Lofi chill** | 10 bài **Lofi Việt tự sáng tác** (~4.5–5.5 phút): Mưa Phố Cổ, Cà Phê Sáng Hà Nội, Đêm Sài Gòn, Hoàng Hôn Hồ Tây, Đèn Lồng Hội An, Sương Sớm Đà Lạt, Gió Đồng Quê, Chuyến Tàu Đêm Bắc Nam, Mùa Hạ Cuối Cùng, Ban Công Tầng Ba | Offline: sinh bằng thuật toán (hợp âm jazz, ngũ cung Bắc/Nam, trống lofi, tiếng đĩa than, tiếng mưa) |
| | + Lofi chill online | Audius (tìm "lofi việt", "lofi vietnam", "lo-fi chill", trending Lo-Fi) |
| 🇻🇳 **Nhạc trẻ** | 26 bài V-pop/lofi gợi ý (Dự Báo Thời Tiết Hôm Nay Mưa, Chàng Trai Bất Tử, Có Hẹn Với Thanh Xuân, Đi Về Nhà, Lạ Lùng, Nàng Thơ, 3107…) → mở bản lofi trên YouTube / Spotify / Zing MP3. **Dán link YouTube** (video/playlist) để phát ngay trong PawHouse qua trình phát nhúng chính thức | Không lưu nhạc có bản quyền |
| 🔎 **Tìm kiếm** | Tìm bài/nghệ sĩ/thể loại trong nhạc offline + Audius | |

**Audius** (`api.audius.co`) là kho nhạc mở, miễn phí, không cần API key. Bài do chính nghệ sĩ đăng và cho phép phát trực tuyến.
Bài V-pop hay lofi Việt nổi tiếng thường **không có** trên Audius vì vướng bản quyền, nên kết quả "lofi việt" tuỳ vào những gì nghệ sĩ tự đăng.
Mất mạng thì nhạc offline vẫn chạy bình thường.

Điều khiển: ▶/⏸ (phím **Space**), ⏮ ⏭, tua, âm lượng, 🔁 lần lượt / 🔂 lặp 1 bài / 🔀 ngẫu nhiên, ⏹ **Tắt nhạc**.

## Deploy GitHub Pages
```bash
git init && git add . && git commit -m "PawHouse 🐾"
git branch -M main
git remote add origin https://github.com/<user>/pawhouse.git
git push -u origin main
```
Settings › Pages › *Deploy from a branch* › `main` / `/ (root)` → `https://<user>.github.io/pawhouse/`

Chạy thử cục bộ: mở `index.html` bằng Live Server hoặc mở trực tiếp file.
Trình duyệt chỉ cho phát âm thanh sau khi người dùng bấm một lần (bấm ▶ hoặc vuốt ve một bé).

## Cấu trúc
```
index.html          giao diện + điều khiển
assets/style.css    giao diện
assets/room.js      căn phòng, AI chó mèo, đồ chơi, ánh sáng
assets/vpop.js      tab Nhạc trẻ + trình phát YouTube nhúng
assets/music.js     piano + lofi tự sáng tác + bộ tổng hợp + Audius + trình phát
```

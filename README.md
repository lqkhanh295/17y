# 🐸 CÓC SÀI GÒN 17Y | EVENT EXPERIENCE PLATFORM
> **Digital Event Experience & Management Platform** — Kỷ niệm 17 năm thành lập CLB Truyền thông Cóc Sài Gòn (2009 - 2026).

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📖 Giới Thiệu (Overview)

Website trải nghiệm sự kiện sinh nhật 17 tuổi của **CLB Truyền thông Cóc Sài Gòn** (FPT University HCMC). Được thiết kế theo phong cách nghệ thuật **Retro Memory Archive × Editorial Scrapbook × Student Culture** (70% Retro Editorial, 20% Playful Graphics, 10% Motion), loại bỏ hoàn toàn các khuôn mẫu generic AI landing page.

---

## 🌟 4 Phân Hệ Trải Nghiệm (4 Core Experience Layers)

### 1. Public Event Experience (`/`)
- **Sticky Editorial Header:** Brand identity Cóc Sài Gòn 17Y, điều hướng mượt mà, bộ phát nhạc nền Web Audio synthesizer không phụ thuộc tệp ngoài, và menu trượt di động (Mobile Drawer).
- **Hero & Poster Composition:** Tiêu đề Display ngoại cỡ (`Bebas Neue`), đồng hồ đếm ngược thời gian thực (Days, Hours, Mins, Secs) không giật khung hình, cụm metadata sự kiện (18:00 Thứ Bảy 15/12/2026 tại Asiana Plaza Tân Phú, TP. HCM).
- **The Party (Chương Đêm Tiệc 17Y):** Bố cục 2 cột tạp chí giới thiệu ý nghĩa 17 năm, lịch trình 4 chặng đêm tiệc và quy chuẩn trang phục Sắc Áo Vàng truyền thống.
- **Memory Wall (Photobook Tư Liệu 17Y):** Bộ sưu tập kỷ niệm dạng scrapbook với ảnh nghiêng tự nhiên, tem dán analog, phân loại mùa (16Y, 15Y, 14Y, Teambuilding, Tác nghiệp) kèm **Lightbox Viewer** điều hướng bàn phím (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Wish Gate (Lưu Bút 17Y):** Khu vực trích dẫn lời chúc chân thành từ các thế hệ Cóc Vàng.
- **Celebration Stage (Sân Khấu 17Y):** Sân khấu tương tác với đàn mascot **Cóc Áo Vàng 2D Vector** dạo chơi thời gian thực, bong bóng thoại lời chúc, pháo hoa confetti và chuông reo ăn mừng.
- **Section 4.6 Yellow CTA Banner:** Khối hiệu triệu ấn tượng như trang cuối của poster sự kiện.

### 2. Guided Registration Experience (`/register`)
- **Bước 1 - Định danh:** Tra cứu MSSV hoặc Họ tên đối chiếu với danh sách mời nội bộ CLB.
- **Bước 2 - Lời ngỏ cá nhân hóa:** Phân hóa thông điệp riêng cho Cựu thành viên (ấm áp, tri ân, trở về nhà) và Thành viên đương nhiệm (nhiệt huyết, gắn kết).
- **Bước 3 - Thanh toán & VietQR:** Ẩn giá vé ở trang ngoài, tự động hiển thị mức phí theo vai trò (349.000đ Thành viên / 449.000đ Cựu thành viên). Hỗ trợ thanh toán 100% hoặc **đặt cọc trước (100k / 150k)**. Mã VietQR Napas247 động sinh tự động chuẩn cú pháp `CSG26 [MSSV] [SDT]`.
- **Bước 4 - Thông tin bảo an:** Thu thập thông tin cá nhân, bắt buộc **SĐT người thân đón về an toàn sau buổi tiệc say sưa** và lưu ý dị ứng món ăn.
- **Bước 5 - Xem lại hồ sơ:** Tóm tắt toàn diện hồ sơ với phím tắt chỉnh sửa nhanh từng phần.
- **Bước 6 - Xác nhận & Kích hoạt Mascot:** Nổ confetti và kích hoạt chú Cóc Áo Vàng mang tên và lời chúc của người đăng ký lên Sân khấu Kỷ Niệm 17Y.

### 3. Participant Portal (`/portal`)
- **Tổng quan & Tiến độ nộp phí:** Thể hiện rõ: *Tổng phí cần đóng*, *Đã được duyệt (Verified)* và *Số dư còn thiếu (Remaining)*.
- **Lịch sử nộp phí bất biến:** Lưu vết toàn bộ các lần nộp biên lai (Đợt 1 cọc, Đợt 2 bù tiền, biên lai bị từ chối kèm lý do).
- **Đóng nốt số dư Đợt 2:** Tự động trừ tiền cọc, sinh mã VietQR đúng với số tiền còn thiếu kèm khung tải biên lai bổ sung.
- **Vé Check-in QR VIP:** Tự động cấp mã vé và QR Check-in khi đạt trạng thái 100% hoàn tất. Tích hợp 1-click lưu sự kiện vào **Google Calendar** và xuất tệp **Apple iCalendar (`.ics`)** nhắc lịch tự động.

### 4. Admin Control Workspace (`/admin`)
- Không gian làm việc tối chuyên sâu (`#111111`, `#181818`, `#222222`), bảo mật bằng mã PIN.
- **Executive Metrics:** 8 thẻ KPI tài chính và nhân sự cập nhật theo thời gian thực.
- **Payment Review Center (3 Cột):** Hàng đợi xử lý $\rightarrow$ Khung soi biên lai (hỗ trợ Zoom In/Out lên 250%, Xoay 90°, Reset) $\rightarrow$ Chi tiết hồ sơ và nút duyệt 100% / từ chối biên lai có lý do.
- **Bàn Soát Vé Check-In Tại Sự Kiện (Check-In Desk):** Nhập hoặc quét mã vé tại cửa, kiểm tra điều kiện 100%, **ngăn chặn gian lận / check-in trùng lặp** kèm cảnh báo thời gian đã vào cửa.
- **Email Campaign Automation:** Lên lịch gửi vé và chặn gửi trùng lặp.
- **Google Sheets Whitelist Sync:** Giả lập đồng bộ danh sách mời với nhật ký Audit Log minh bạch.
- **Xuất Báo Cáo Excel:** Xuất file CSV định dạng chuẩn UTF-8 BOM hiển thị tiếng Việt trọn vẹn.

---

## 🎨 Bảng Màu & Typography (Design System)

| Token Name | Hex | Ý Nghĩa |
| :--- | :--- | :--- |
| **Ink Black** | `#111111` | Mực in, cấu trúc chữ, độ tương phản cao |
| **Signature Yellow** | `#F5C400` | Sắc áo truyền thống Cóc Sài Gòn, điểm nhấn CTA |
| **Paper Cream** | `#F4F0E6` | Nền giấy in mỹ thuật, xúc giác vintage |
| **Archive Red** | `#D94C2B` | Con dấu kỷ niệm, cảnh báo, nhãn Cựu TV |
| **White** | `#FFFFFF` | Khung ảnh polaroid, tương phản bề mặt |

**Bộ phông chữ:**
- **Display:** `Bebas Neue`
- **Body & UI:** `Space Grotesk`
- **Handwritten:** `Caveat`
- **Vietnamese Accent:** `Be Vietnam Pro`

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### Yêu cầu môi trường
- Node.js $\ge$ 18.x
- npm $\ge$ 9.x

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy môi trường phát triển (Dev Server)
```bash
npm run dev
```
> Ứng dụng chạy tại: **http://localhost:3000/**

### 3. Đóng gói sản phẩm (Production Build)
```bash
npm run build
```

---

## 🔑 Tài Khoản & Truy Cập Nhanh

- **Tra cứu hồ sơ mẫu:**
  - MSSV: `SE120101` (Huỳnh Tấn Phát - Cựu thành viên, đã duyệt 100%, có vé VIP)
  - MSSV: `SE170112` (Nguyễn Phúc An - Thành viên, đã cọc 150k, còn thiếu 199k)
- **Cổng Quản Trị BTC:**
  - Đường dẫn: `http://localhost:3000/admin`
  - Mã PIN BTC: cấu hình qua biến môi trường `ADMIN_PIN` trên server

---

## 📜 Giấy Phép (License)
Dự án được phát hành dưới giấy phép [MIT License](LICENSE).
Bản quyền © 2026 CLB Truyền thông Cóc Sài Gòn.

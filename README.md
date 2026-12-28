# CSE122 – Bài tập Thực hành Lập trình Web (`2551271117`)

## Giới thiệu (Description)

Repository lưu trữ toàn bộ **30 bài tập thực hành** (`ex01` – `ex30`) của học phần **CSE122 – Lập trình Web** (Trường Đại học Thủy lợi – TLU).  
Các bài tập bao quát kiến thức từ nền tảng **HTML5 ngữ nghĩa**, **JavaScript ES6+** (DOM, Events, Timer, Form Validation, Calculator Parser), **CSS3 hiện đại** (Flexbox, CSS Grid, CSS Variables, Responsive Design, Filter & Animation) đến **Bootstrap 6** (Navbar & Drawer, Grid 12 cột, Form Validation, Card, Dialog, Accordion, Carousel, Tabs, Table & Pagination, Admin Dashboard).

---

## Danh sách bài tập

| Thư mục | Tên bài tập | Kỹ thuật chính |
| :--- | :--- | :--- |
| `ex01` | Trang thơ “Bốn mùa” | HTML5 semantic, CSS typography, `:root`, responsive |
| `ex02` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Linear gradient, float image, box-shadow |
| `ex03` | Trang giới thiệu Di sản Vịnh Hạ Long | Gradient background, sapo box, drop cap (`::first-letter`), float |
| `ex04` | Trang giới thiệu thành phố Đà Nẵng | Drop cap, `object-fit`, `transform` hover, responsive |
| `ex05` | Trang giới thiệu Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột, danh sách `square`/`circle`, semantic HTML5 |
| `ex06` | Bảng danh sách “Các món ngon Hà Nội” | HTML `<table>`, `nth-child` zebra striping, Grid layout |
| `ex07` | Chương trình khuyến mãi dầu gội Double Rich | Grid 3 cột với đường phân cách, float image, responsive |
| `ex08` | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | Layout 2 vùng, anchor navigation (`#id`), `<section>`/`<article>` |
| `ex09` | Trang Hồ sơ cá nhân trực tuyến (CV Online) | CV 2 cột với Grid/Flexbox, skill badges, external links |
| `ex10` | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | Form controls (`input`, `select`, `textarea`, `checkbox`), accessibility |
| `ex11` | Thư viện ảnh danh thắng Việt Nam | Theme tối, Grid 3×2, `<figure>` / `<figcaption>`, `object-fit` |
| `ex12` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | JS `Date`, kiểm tra ngày hợp lệ, tính thứ tự động, ARIA |
| `ex13` | Đồng hồ số điện tử thời gian thực | `setInterval`, hiển thị chữ số bằng ảnh, nhấp nháy dấu `:`, lời chào theo giờ |
| `ex14` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Card Grid 3 cột, semantic HTML5, responsive breakpoints |
| `ex15` | Ứng dụng Máy tính bỏ túi (Calculator) | Grid 4×5, recursive expression parser, hỗ trợ bàn phím vật lý |
| `ex16` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | `<template>`, thêm/đánh dấu/xoá công việc, đếm tự động |
| `ex17` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Real-time & submit validation, `aria-describedby`, `aria-live` |
| `ex18` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | Grid `2fr 1fr`, drop cap, multi-column list (`columns: 2`) |
| `ex19` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Grid 2 cột, `text-shadow`, viền nét đứt, `loading="lazy"` |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | Pure CSS `:has()`, CSS3 `filter`, `mask-image`, SVG `<feDisplacementMap>` |
| `ex21` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `grid-template-areas`, chuyển tab bằng CSS `:target` & JS |
| `ex22` | Chuyển đổi giao diện Sáng / Tối | CSS Custom Properties (`:root`), toggle switch `role="switch"`, transition mượt |
| `ex23` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | Hover `scale(1.12)`, gradient overlay, `prefers-reduced-motion` |
| `ex24` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | Grid 3 cột, card nổi bật (`translateY`), ARIA accessibility |
| `ex25` | Trang du lịch với Navbar & Grid | Bootstrap 6 Navbar, Drawer responsive, Grid 12 cột (`md:col-4`), Card |
| `ex26` | Form đăng ký CLB Lập trình Web với Bootstrap | Bootstrap 6 Form Grid, `data-bs-validate`, radio/check, JS xử lý kết quả |
| `ex27` | Trang sản phẩm du lịch với Card, Modal & Accordion | Bootstrap 6 Card Grid, native `<dialog>` động, `<details>` Accordion |
| `ex28` | Trình chiếu ảnh Carousel & Tabs | Bootstrap 6 `carousel-overlay`, caption overlay, `nav-pills` & `tab-content` |
| `ex29` | Bảng dữ liệu sinh viên & Phân trang | Bootstrap 6 `table-responsive`, `data-bs-theme="dark"`, Badge, Pagination |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard | Bootstrap 6 Sidebar, KPI Cards, Progress Bar, List Group tiến độ chương |

---

## Cấu trúc thư mục (Directory Structure)

```text
cse122-2551271117/
├── README.md
├── .gitignore
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ...
├── ex12/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ...
└── ex30/
    ├── index.html
    └── css/
        └── style.css
```

---

## Công nghệ sử dụng (Technologies)

- **HTML5**: Cấu trúc ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<template>`, `<dialog>`, `<details>`), chuẩn SEO và Accessibility (`lang="vi"`, `alt`, `aria-*`).
- **CSS3**: CSS Custom Properties (`:root`), Flexbox, CSS Grid, Media Queries (Responsive), `transition`, `transform`, `filter`, SVG Filter.
- **JavaScript (ES6+)**: `const`/`let`, Arrow Functions, Template Literals, DOM Manipulation, Event Delegation, `Date` API, `setInterval`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: Grid responsive (`sm:`, `md:`, `lg:`), Navbar & Drawer, Form Validation (`data-bs-validate`), Dialog, Accordion, Carousel, Tabs, Table, Pagination, Theme utilities.

---

## Cài đặt & Cách chạy (Installation & Usage)

### 1. Tải mã nguồn

```bash
git clone https://github.com/tuannhhna/cse122-2551271117.git
cd cse122-2551271117
```

### 2. Chạy bài tập

- **Cách 1 (Mở trực tiếp):** Mở tệp `ex01/index.html` (đến `ex30/index.html`) trực tiếp bằng trình duyệt web (Chrome, Edge, Firefox).
- **Cách 2 (Chạy bằng Local Server):**

```bash
# Sử dụng Python 3
python -m http.server 8000

# Hoặc sử dụng Node.js
npx serve .
```

Sau đó truy cập trình duyệt tại địa chỉ `http://localhost:8000/ex01/` (thay `ex01` bằng bài tập muốn xem).

---

## Tác giả & Liên hệ (Author & Contact)

- **Mã sinh viên:** `2551271117`
- **Học phần:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)

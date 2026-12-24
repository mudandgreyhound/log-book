// เปิดจาก GitHub Pages ให้เรียก API ผ่าน cloudflared; เปิดจากตัว API เองใช้ที่อยู่เดียวกัน
window.LOGBOOK_API = location.hostname.endsWith("github.io") ? "https://log-book.mobile1234.site" : "";

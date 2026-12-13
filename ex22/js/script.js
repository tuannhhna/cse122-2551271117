const nutGat = document.getElementById("doi-che-do");
const trangThai = document.getElementById("trang-thai");

function capNhatCheDo() {
    const dangToi = nutGat.checked;

    document.body.classList.toggle("toi", dangToi);

    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ Tối (đang bật)."
        : "Đây là giao diện ở chế độ Sáng.";
}

nutGat.addEventListener("change", capNhatCheDo);
capNhatCheDo();
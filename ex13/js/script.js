const dongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");
const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");

function doiHaiAnh(so, anhChuc, anhDonVi) {
    const hangChuc = Math.floor(so / 10);
    const hangDonVi = so % 10;

    anhChuc.src = "images/0" + hangChuc + ".gif";
    anhDonVi.src = "images/0" + hangDonVi + ".gif";
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    doiHaiAnh(gio, gioChuc, gioDonVi);
    doiHaiAnh(phut, phutChuc, phutDonVi);
    doiHaiAnh(giay, giayChuc, giayDonVi);

    const thoiGian = [gio, phut, giay]
        .map(so => String(so).padStart(2, "0"))
        .join(":");
    dongHo.setAttribute("aria-label", thoiGian);

    let cauChao;
    if (gio < 12) {
        cauChao = "Chào buổi sáng";
    } else if (gio < 18) {
        cauChao = "Chào buổi chiều";
    } else {
        cauChao = "Chào buổi tối";
    }

    if (loiChao.textContent !== cauChao) {
        loiChao.textContent = cauChao;
    }
}

capNhat();
setInterval(capNhat, 1000);

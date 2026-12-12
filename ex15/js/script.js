const banPhim = document.getElementById("ban-phim");
const dongPhepTinh = document.getElementById("phep-tinh");
const dongKetQua = document.getElementById("ket-qua");

let bieuThuc = "";
let vuaTinh = false;

function hienThiPhepTinh() {
    dongPhepTinh.textContent = bieuThuc
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", " − ");
}

function tinhGiaTri(chuoi) {
    const cacPhan = chuoi.match(
        /(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[+\-*/%()]/g
    ) || [];

    if (!chuoi || cacPhan.join("") !== chuoi) {
        throw new Error("Phép tính không hợp lệ");
    }

    let viTri = 0;

    function nhanPhan(phan) {
        if (cacPhan[viTri] !== phan) {
            return false;
        }

        viTri++;
        return true;
    }

    function docSoHoacNgoac() {
        let giaTri;

        if (nhanPhan("(")) {
            giaTri = docCongTru();

            if (!nhanPhan(")")) {
                throw new Error("Thiếu dấu đóng ngoặc");
            }
        } else {
            const phan = cacPhan[viTri];

            if (phan === undefined || !/^[\d.]/.test(phan)) {
                throw new Error("Thiếu số");
            }

            giaTri = Number(phan);
            viTri++;
        }

        while (nhanPhan("%")) {
            giaTri /= 100;
        }

        return giaTri;
    }

    function docSoCoDau() {
        if (nhanPhan("-")) {
            return -docSoCoDau();
        }

        if (nhanPhan("+")) {
            return docSoCoDau();
        }

        return docSoHoacNgoac();
    }

    function docNhanChia() {
        let giaTri = docSoCoDau();

        while (cacPhan[viTri] === "*" || cacPhan[viTri] === "/") {
            const phepTinh = cacPhan[viTri++];
            const soBenPhai = docSoCoDau();

            if (phepTinh === "*") {
                giaTri *= soBenPhai;
            } else {
                if (soBenPhai === 0) {
                    throw new Error("Không thể chia cho 0");
                }

                giaTri /= soBenPhai;
            }
        }

        return giaTri;
    }

    function docCongTru() {
        let giaTri = docNhanChia();

        while (cacPhan[viTri] === "+" || cacPhan[viTri] === "-") {
            const phepTinh = cacPhan[viTri++];
            const soBenPhai = docNhanChia();

            if (phepTinh === "+") {
                giaTri += soBenPhai;
            } else {
                giaTri -= soBenPhai;
            }
        }

        return giaTri;
    }

    const ketQua = docCongTru();

    if (viTri !== cacPhan.length || !Number.isFinite(ketQua)) {
        throw new Error("Phép tính không hợp lệ");
    }

    return ketQua;
}

function themNgoac() {
    const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
    const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
    const daCoToanHang = /[\d.%)]$/.test(bieuThuc);

    if (daCoToanHang && soNgoacMo > soNgoacDong) {
        bieuThuc += ")";
    } else if (daCoToanHang) {
        bieuThuc += "*(";
    } else {
        bieuThuc += "(";
    }
}

banPhim.addEventListener("click", function (suKien) {
    const nut = suKien.target.closest("button[data-phim]");

    if (!nut) {
        return;
    }

    const phim = nut.dataset.phim;

    if (phim === "C") {
        bieuThuc = "";
        vuaTinh = false;
        dongKetQua.textContent = "0";
        hienThiPhepTinh();
        return;
    }

    if (phim === "=") {
        if (!bieuThuc) {
            return;
        }

        hienThiPhepTinh();

        try {
            const giaTri = tinhGiaTri(bieuThuc);
            bieuThuc = String(Number(giaTri.toPrecision(12)));
            dongKetQua.textContent = bieuThuc;
        } catch (loi) {
            dongKetQua.textContent = loi.message;
            bieuThuc = "";
        }

        vuaTinh = true;
        return;
    }

    if (vuaTinh) {
        if (/^[\d.]$/.test(phim) || phim === "()") {
            bieuThuc = "";
        }

        dongKetQua.textContent = "0";
        vuaTinh = false;
    }

    if (phim === "()") {
        themNgoac();
    } else {
        bieuThuc += phim;
    }

    hienThiPhepTinh();
});
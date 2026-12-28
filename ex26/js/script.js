/* Bài 26: Xử lý gửi biểu mẫu và hiển thị kết quả đăng ký CLB */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("frmClb");
  const resultBox = document.getElementById("ketQua");

  if (!form || !resultBox) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      resultBox.classList.add("d-none");
      return;
    }

    const fullName = document.getElementById("hoTen").value.trim();
    const studentId = document.getElementById("maSv").value.trim();
    const className = document.getElementById("lop").value;
    const selectedSkillInput = form.querySelector('input[name="kn"]:checked');
    const selectedSkill = selectedSkillInput ? selectedSkillInput.value : "";

    resultBox.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${selectedSkill}`;
    resultBox.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    resultBox.textContent = "";
    resultBox.classList.add("d-none");
  });
});

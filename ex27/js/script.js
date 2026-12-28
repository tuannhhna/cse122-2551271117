/* Bài 27: Cập nhật nội dung hộp thoại chi tiết địa điểm du lịch */

document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("md");
  const titleElement = document.getElementById("mdTitle");
  const bodyElement = document.getElementById("mdBody");

  if (!dialog || !titleElement || !bodyElement) {
    return;
  }

  const updateDialogContent = (trigger) => {
    if (!trigger) {
      return;
    }

    const title = trigger.dataset.title || "Chi tiết điểm đến";
    const info = trigger.dataset.info || "";
    titleElement.textContent = title;
    bodyElement.textContent = info;
  };

  dialog.addEventListener("show.bs.dialog", (event) => {
    updateDialogContent(event.relatedTarget);
  });

  document.querySelectorAll('[data-bs-toggle="dialog"][data-bs-target="#md"]').forEach((button) => {
    button.addEventListener("click", () => {
      updateDialogContent(button);
    });
  });
});

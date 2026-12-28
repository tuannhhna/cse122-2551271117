/* Bài 29: Chuyển trạng thái trang đang chọn trên thanh phân trang */

document.addEventListener("DOMContentLoaded", () => {
  const pagination = document.getElementById("studentPagination");

  if (!pagination) {
    return;
  }

  const totalPages = 3;
  let currentPage = 1;

  const prevItem = pagination.querySelector('[data-page="prev"]');
  const nextItem = pagination.querySelector('[data-page="next"]');
  const numberItems = Array.from(pagination.querySelectorAll('[data-page]')).filter(
    (item) => item.dataset.page !== "prev" && item.dataset.page !== "next"
  );

  const setActivePage = (page) => {
    currentPage = Math.max(1, Math.min(totalPages, page));

    numberItems.forEach((item) => {
      const link = item.querySelector(".page-link");
      const isActive = Number(item.dataset.page) === currentPage;
      item.classList.toggle("active", isActive);
      if (link) {
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    if (prevItem) {
      const isFirst = currentPage === 1;
      const prevLink = prevItem.querySelector(".page-link");
      prevItem.classList.toggle("disabled", isFirst);
      if (prevLink) {
        prevLink.setAttribute("aria-disabled", String(isFirst));
        prevLink.tabIndex = isFirst ? -1 : 0;
      }
    }

    if (nextItem) {
      const isLast = currentPage === totalPages;
      const nextLink = nextItem.querySelector(".page-link");
      nextItem.classList.toggle("disabled", isLast);
      if (nextLink) {
        nextLink.setAttribute("aria-disabled", String(isLast));
        nextLink.tabIndex = isLast ? -1 : 0;
      }
    }
  };

  pagination.addEventListener("click", (event) => {
    const link = event.target.closest(".page-link");
    if (!link) {
      return;
    }

    event.preventDefault();
    const item = link.closest(".page-item");
    if (!item || item.classList.contains("disabled")) {
      return;
    }

    const action = item.dataset.page;
    if (action === "prev") {
      setActivePage(currentPage - 1);
    } else if (action === "next") {
      setActivePage(currentPage + 1);
    } else {
      setActivePage(Number(action));
    }
  });
});

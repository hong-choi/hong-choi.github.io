(function () {
  const OFFICE_CONFIG = {
    officeName: "법무사 최희홍 사무소",
    ownerName: "최희홍",
    phone: "010-2340-9362",
    email: "widepizza@nate.com",
    address: "서울특별시 서대문구 통일로 428-1, 3층",
    hours: "평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)",
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (OFFICE_CONFIG[key]) el.textContent = OFFICE_CONFIG[key];
  });

  const copyBtn = document.getElementById("btn-copy-guide-url");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        const old = copyBtn.textContent;
        copyBtn.textContent = "✔ 안내 링크 복사됨";
        setTimeout(() => {
          copyBtn.textContent = old;
        }, 1800);
      } catch (_) {
        window.prompt("아래 주소를 복사해 전달하세요:", url);
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const hubCards = document.querySelectorAll(".hub-card[data-group]");
  if (filterButtons.length && hubCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-filter");
        hubCards.forEach((card) => {
          const group = card.getAttribute("data-group");
          card.classList.toggle("hidden", target !== "all" && group !== target);
        });
      });
    });
  }
})();

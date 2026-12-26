// فایل بازیابی و تثبیت فوری داشبورد، کارت‌ها و لینک فیسبوک
(function rescueDashboardAndUI() {
  function restoreDashboardCards() {
    const dash = document.getElementById("dashboard");
    const cardsWrap = dash ? dash.querySelector(".cards") : null;
    if (!dash || !cardsWrap) return;

    // بازگرداندن تمام کارت‌ها در صورت گیر کردن در حالت مخفی
    const splitGrid = document.getElementById("dashTopSplitGrid");
    if (splitGrid) {
      const movedCards = Array.from(splitGrid.querySelectorAll(".card"));
      movedCards.reverse().forEach(c => cardsWrap.prepend(c));
      splitGrid.remove();
    }

    cardsWrap.style.display = "grid";
    cardsWrap.querySelectorAll(".card").forEach(c => {
      c.style.display = "flex";
    });

    // اتصال لینک فیسبوک به نوار متحرک پایین صفحه
    const ticker = document.getElementById("devMarqueeBar");
    if (ticker) {
      ticker.onclick = function () {
        window.open("https://facebook.com", "_blank");
      };
    }
  }

  restoreDashboardCards();
  document.addEventListener("DOMContentLoaded", restoreDashboardCards);
  setTimeout(restoreDashboardCards, 800);
})();

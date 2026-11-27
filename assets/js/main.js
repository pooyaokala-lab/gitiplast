/* گیتی پلاست — اسکریپت سایت */
(function () {
  "use strict";

  // منوی موبایل
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // سال جاری شمسی در فوتر
  var yearEl = document.querySelectorAll("[data-year]");
  try {
    var y = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date());
    yearEl.forEach(function (el) { el.textContent = y; });
  } catch (e) { /* اگر مرورگر تقویم شمسی نداشت، عدد پیش‌فرض HTML می‌ماند */ }

  // فرم تماس / درخواست قیمت
  // تا وقتی سرور ندارید، فرم فقط پیام تأیید نشان می‌دهد و چیزی ارسال نمی‌کند.
  // بعد از راه‌اندازی سرور، آدرس endpoint را در data-endpoint فرم بگذارید.
  var form = document.querySelector("form[data-quote-form]");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var status = form.querySelector(".form-status");
      var endpoint = form.getAttribute("data-endpoint");
      var data = new FormData(form);
      var done = function (ok) {
        status.hidden = false;
        status.textContent = ok
          ? "درخواست شما ثبت شد. کارشناس فروش در اولین روز کاری تماس می‌گیرد."
          : "ارسال انجام نشد. لطفاً با شماره دفتر تماس بگیرید.";
        if (ok) form.reset();
      };
      if (!endpoint) {
        // هنوز سروری برای دریافت فرم نیست: به بازدیدکننده راست می‌گوییم چیزی ارسال نشد.
        status.hidden = false;
        status.textContent = "ارسال آنلاین فرم به‌زودی فعال می‌شود. لطفاً فعلاً با شماره‌های همین صفحه تماس بگیرید یا ایمیل بزنید.";
        return;
      }
      fetch(endpoint, { method: "POST", body: data })
        .then(function (r) { done(r.ok); })
        .catch(function () { done(false); });
    });
  }
})();

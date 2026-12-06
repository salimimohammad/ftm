const services = {
  hifu: {
    name: "هایفو",
    desc: "برای افتادگی و شلی پوست صورت، لیفت غیرجراحی با امواج آلتراسوند پیشنهاد می‌شود."
  },
  meso: {
    name: "مزونیدلینگ یا جالاپرو",
    desc: "برای کدری و افت کیفیت پوست، هر دو روش برای شادابی و تحریک کلاژن مناسب هستند."
  },
  sweat: {
    name: "بوتاکس تعریق",
    desc: "برای تعریق بیش‌ازحد، تزریق بوتاکس در ناحیه موردنظر پیشنهاد می‌شود."
  },
  lip: {
    name: "فیلر لب",
    desc: "برای افزایش حجم و فرم‌دهی طبیعی لب‌ها مناسب است."
  },
  cheek: {
    name: "فیلر گونه",
    desc: "برای افزایش حجم و برجستگی طبیعی گونه‌ها پیشنهاد می‌شود."
  },
  smile: {
    name: "فیلر خط خنده",
    desc: "برای محو و کم‌رنگ‌کردن خطوط اطراف بینی و دهان مناسب است."
  }
};

const questionBox = document.getElementById("quiz-question");
const resultBox = document.getElementById("quiz-result");
const resultService = document.getElementById("result-service");
const resultDesc = document.getElementById("result-desc");
const retryBtn = document.getElementById("quiz-retry");

document.querySelectorAll(".quiz-option").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const key = btn.getAttribute("data-service");
    const service = services[key];
    if (!service) return;
    resultService.textContent = service.name;
    resultDesc.textContent = service.desc;
    questionBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
  });
});

retryBtn.addEventListener("click", function () {
  resultBox.classList.add("hidden");
  questionBox.classList.remove("hidden");
});

// شماره واتساپ کلینیک - این رو با شماره واقعی جایگزین کن
const CLINIC_WHATSAPP = "98912XXXXXXX";

const bookingForm = document.getElementById("booking-form");
const bookingError = document.getElementById("booking-error");

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("b-name").value.trim();
  const phone = document.getElementById("b-phone").value.trim();
  const service = document.getElementById("b-service").value;

  if (!name || !phone) {
    bookingError.classList.add("show");
    return;
  }
  bookingError.classList.remove("show");

  let message = "سلام، درخواست نوبت دارم.\nنام: " + name + "\nشماره تماس: " + phone;
  if (service) message += "\nخدمت موردنظر: " + service;

  const url = "https://wa.me/" + CLINIC_WHATSAPP + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
});

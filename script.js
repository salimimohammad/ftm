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

// درخت سوال‌ها: هر سوال یا به سوال بعدی میره (next) یا به یه نتیجه ختم میشه (result)
// note اختیاریه و فقط یه توضیح اضافه به نتیجه نهایی اضافه می‌کنه
const quizSteps = {
  start: {
    question: "نگرانی اصلی‌ات مربوط به کدوم ناحیه است؟",
    options: [
      { label: "پوست کل صورت", next: "skin" },
      { label: "لب", next: "lip" },
      { label: "گونه", next: "cheek" },
      { label: "اطراف بینی و دهان (خط خنده)", next: "smile" },
      { label: "تعریق زیاد", next: "sweat" }
    ]
  },
  skin: {
    question: "دقیقاً از چی ناراضی‌ای؟",
    options: [
      { label: "افتادگی و شلی پوست", result: "hifu" },
      { label: "کدری، چروک ریز و کیفیت پایین پوست", result: "meso" }
    ]
  },
  lip: {
    question: "دنبال چه نوع تغییری توی لب هستی؟",
    options: [
      { label: "فقط کمی طبیعی‌تر و شاداب‌تر", result: "lip", note: "برای یه نتیجه ظریف و طبیعی، حجم کم پیشنهاد می‌شود." },
      { label: "حجم محسوس‌تر و پرتر", result: "lip", note: "برای حجم محسوس‌تر، تزریق با مقدار بیشتر در نظر گرفته می‌شود." }
    ]
  },
  cheek: {
    question: "دوست داری گونه‌ت چه حالتی پیدا کنه؟",
    options: [
      { label: "برجستگی ملایم و طبیعی", result: "cheek", note: "برای برجستگی ملایم، حجم کم و فرم طبیعی پیشنهاد می‌شود." },
      { label: "حجم و فرم محسوس‌تر", result: "cheek", note: "برای فرم محسوس‌تر، حجم بیشتری در نظر گرفته می‌شود." }
    ]
  },
  smile: {
    question: "خط خنده‌ت چقدر عمیقه؟",
    options: [
      { label: "کم‌عمق و تازه‌شروع", result: "smile", note: "برای خط کم‌عمق، یک جلسه معمولاً کافی است." },
      { label: "عمیق و قدیمی", result: "smile", note: "برای خط عمیق‌تر، ممکن است بیش از یک جلسه لازم باشد." }
    ]
  },
  sweat: {
    question: "تعریق زیاد بیشتر کجا اذیتت می‌کنه؟",
    options: [
      { label: "زیربغل", result: "sweat", note: "تزریق بوتاکس در ناحیه زیربغل انجام می‌شود." },
      { label: "کف دست یا کف پا", result: "sweat", note: "تزریق بوتاکس در ناحیه کف دست یا پا انجام می‌شود." }
    ]
  }
};

const totalSteps = 2;
let history = ["start"];

const progressEl = document.getElementById("quiz-progress");
const labelEl = document.getElementById("quiz-label");
const optionsEl = document.getElementById("quiz-options");
const backBtn = document.getElementById("quiz-back");
const questionBox = document.getElementById("quiz-question");
const resultBox = document.getElementById("quiz-result");
const resultService = document.getElementById("result-service");
const resultDesc = document.getElementById("result-desc");
const retryBtn = document.getElementById("quiz-retry");

function renderStep() {
  const stepKey = history[history.length - 1];
  const step = quizSteps[stepKey];

  progressEl.textContent = "سوال " + history.length + " از " + totalSteps;
  labelEl.textContent = step.question;
  optionsEl.innerHTML = "";

  step.options.forEach(function (opt) {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt.label;
    btn.addEventListener("click", function () {
      if (opt.next) {
        history.push(opt.next);
        renderStep();
      } else if (opt.result) {
        showResult(opt.result, opt.note);
      }
    });
    optionsEl.appendChild(btn);
  });

  backBtn.classList.toggle("hidden", history.length <= 1);
}

function showResult(key, note) {
  const service = services[key];
  if (!service) return;
  resultService.textContent = service.name;
  resultDesc.textContent = note ? service.desc + " " + note : service.desc;
  questionBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
}

backBtn.addEventListener("click", function () {
  if (history.length > 1) {
    history.pop();
    renderStep();
  }
});

retryBtn.addEventListener("click", function () {
  history = ["start"];
  resultBox.classList.add("hidden");
  questionBox.classList.remove("hidden");
  renderStep();
});

renderStep();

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

const today = new Date();
document.getElementById("date").textContent = today.toLocaleDateString(
  "tr-TR",
  {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  },
);

const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const result = document.getElementById("result");
    const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let ok = true;

    function check(input, errorText) {
      document.getElementById(input.id + "-error").textContent = errorText;
      if (errorText) {
        input.classList.add("wrong");
        ok = false;
      } else {
        input.classList.remove("wrong");
      }
    }

    check(name, name.value.trim() === "" ? "Lütfen adınızı yazın." : "");
    check(
      message,
      message.value.trim() === "" ? "Lütfen mesajınızı yazın." : "",
    );

    if (email.value.trim() === "") {
      check(email, "Lütfen e-posta adresinizi yazın.");
    } else if (!emailRule.test(email.value.trim())) {
      check(email, "Bu e-posta adresi geçerli değil. Örnek: ad@ornek.com");
    } else {
      check(email, "");
    }

    if (!ok) {
      result.textContent =
        "Mesaj gönderilmedi. Lütfen işaretli alanları düzeltin.";
      return;
    }

    form.reset();
    result.textContent = "Teşekkürler! Mesajınız iletildi.";
  });
}

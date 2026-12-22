(() => {
  const phone = "+91 88059 63225";
  const whatsappNumber = "+91 88059 63225";
  const normalizedPhone = phone.replace(/\D/g, "");
  const normalizedWhatsApp = whatsappNumber.replace(/\D/g, "");

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const setMenu = (open) => {
    if (!menuToggle || !nav) return;
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", open);
  };

  menuToggle?.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item?.classList.toggle("open");
      button.setAttribute("aria-expanded", String(Boolean(open)));
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add("visible"));
  }

  document.querySelectorAll(".route-book").forEach((link) => {
    link.addEventListener("click", () => {
      const route = link.dataset.route || "";
      const drop = document.querySelector("#drop");
      if (drop && route) drop.value = route.replace("Pune to ", "");
    });
  });

  const alertMissingContact = (event) => {
    event.preventDefault();
    window.alert("Please add the CityCab phone/WhatsApp number in the website configuration.");
  };

  document.querySelectorAll(".contact-call").forEach((link) => {
    if (normalizedPhone) link.href = `tel:${normalizedPhone}`;
    else link.addEventListener("click", alertMissingContact);
  });

  document.querySelectorAll(".contact-whatsapp").forEach((link) => {
    if (normalizedWhatsApp) link.href = `https://wa.me/${normalizedWhatsApp}`;
    else link.addEventListener("click", alertMissingContact);
  });

  const form = document.querySelector("#booking");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = form.querySelector(".form-error");
    const data = new FormData(form);
    const required = ["pickup", "drop", "date", "time", "cabType"];
    const missing = required.filter((name) => !String(data.get(name) || "").trim());
    if (missing.length) {
      error.textContent = "Please complete pickup, drop, date, time and cab type.";
      form.querySelector(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    if (!normalizedWhatsApp) {
      error.textContent = "WhatsApp number is missing. Please add [ADD WHATSAPP] to enable booking.";
      window.alert("Please add the CityCab WhatsApp number in the website configuration.");
      return;
    }
    const tripType = String(data.get("tripType") || "One-way");
    const message = [
      "Hello CityCab, I would like to request a fare.",
      `Trip type: ${tripType}`,
      `Pickup: ${data.get("pickup")}`,
      `Drop: ${data.get("drop")}`,
      `Date: ${data.get("date")}`,
      `Time: ${data.get("time")}`,
      `Cab type: ${data.get("cabType")}`,
    ].join("\n");
    window.open(`https://wa.me/${normalizedWhatsApp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
})();

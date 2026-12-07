(() => {
  const config = window.HEALING_CONFIG || {};
  const hasSupabaseConfig = config.SUPABASE_URL && config.SUPABASE_ANON_KEY &&
    !config.SUPABASE_URL.startsWith("YOUR_") && !config.SUPABASE_ANON_KEY.startsWith("YOUR_");
  let supabase = null;
  if (hasSupabaseConfig && window.supabase) {
    supabase = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  }

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
  document.getElementById("year").textContent = new Date().getFullYear();

  const dateInput = document.getElementById("date");
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  document.querySelectorAll(".book-service").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("service").value = button.dataset.service;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  const giftAmount = document.getElementById("giftAmount");
  const customAmount = document.getElementById("customAmount");
  giftAmount.addEventListener("change", () => {
    const custom = giftAmount.value === "Custom";
    customAmount.hidden = !custom;
    customAmount.required = custom;
    if (!custom) customAmount.value = "";
  });
  document.getElementById("giftFormElement").addEventListener("submit", async event => {
    event.preventDefault();
    const amount = giftAmount.value === "Custom" ? customAmount.value : giftAmount.value;
    if (!amount || Number(amount) <= 0) return;
    const name = document.getElementById("giftName").value.trim();
    const email = document.getElementById("giftEmail").value.trim();
    const message = `Hello Healing Massage! I'd like to enquire about an eGift Card.\nAmount: AUD $${amount}\nName: ${name}\nEmail: ${email}`;
    window.open(`https://wa.me/61414271719?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });

  const bookingForm = document.getElementById("bookingForm");
  const bookingStatus = document.getElementById("bookingStatus");
  bookingForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(bookingForm).entries());
    const payload = {
      customer_name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim() || null,
      service: data.service,
      preferred_date: data.date,
      preferred_time: data.time || null,
      message: data.message.trim() || null
    };
    const submit = bookingForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Sending request…";
    try {
      if (supabase) {
        const { error } = await supabase.from("bookings").insert(payload);
        if (error) throw error;
        bookingStatus.textContent = "Thank you! Your request has been received. We will contact you to confirm your appointment.";
        bookingForm.reset();
      } else {
        const msg = `Hello Healing Massage, I'd like to request a booking:\nName: ${payload.customer_name}\nPhone: ${payload.phone}\nEmail: ${payload.email || "-"}\nService: ${payload.service}\nDate: ${payload.preferred_date}\nTime: ${payload.preferred_time || "Any available time"}\nMessage: ${payload.message || "-"}`;
        window.open(`https://wa.me/61414271719?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
        bookingStatus.textContent = "Your booking details are ready in WhatsApp. Please send the message to complete your request.";
      }
    } catch (error) {
      console.error(error);
      bookingStatus.textContent = "Sorry, we couldn't submit your request. Please contact us on +61 414 271 719.";
      bookingStatus.style.color = "#a33";
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Request a Booking <span>↗</span>';
    }
  });
})();
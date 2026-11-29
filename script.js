// ChargeX website interactions.
// Replace this with your official Quasarix email address before publishing.
// Add your WhatsApp number with country code, digits only (India example: 919876543210).
const WHATSAPP_NUMBER = "917902737343";
const CONTACT_EMAIL = "your-email@example.com";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const interest = data.get("interest");
  const message = data.get("message").trim();

  if (!name || !email) return;

  if (CONTACT_EMAIL === "your-email@example.com") {
    document.getElementById("formStatus").textContent =
      "Demo form: open script.js and replace CONTACT_EMAIL with your official email address to receive enquiries.";
    return;
  }

  const subject = encodeURIComponent(`ChargeX enquiry — ${interest}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\nMessage:\n${message}`
  );
  document.getElementById("formStatus").textContent =
    "Opening your email app with the enquiry details…";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});


// WhatsApp enquiry / order links. This creates an enquiry only; it does not take payment.
document.querySelectorAll("[data-order-link]").forEach(link => {
  const model = link.dataset.model || "ChargeX product";
  const message = `Hello Quasarix! I am interested in ChargeX (${model}). Please share product details, availability and ordering information.`;
  link.addEventListener("click", event => {
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
      event.preventDefault();
      document.getElementById("formStatus").textContent =
        "To activate WhatsApp enquiries, replace WHATSAPP_NUMBER in script.js with your country code and phone number (digits only).";
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      return;
    }
    event.preventDefault();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    // Same-tab navigation is more reliable on mobile browsers than window.open().
    window.location.href = url;
  });
});


// QR code generator: use the final published website URL, not a local file address.
const qrInput = document.getElementById("qrUrl");
const qrBox = document.getElementById("qrCanvas");
const qrButton = document.getElementById("generateQr");
const qrDownload = document.getElementById("downloadQr");
const qrStatus = document.getElementById("qrStatus");
let qrReady = false;

qrButton.addEventListener("click", () => {
  const value = qrInput.value.trim();
  let parsed;
  try { parsed = new URL(value); } catch (_) {
    qrStatus.textContent = "Please enter a complete public website URL, beginning with https://";
    return;
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    qrStatus.textContent = "Please use an http:// or https:// website address.";
    return;
  }
  if (typeof QRCode === "undefined") {
    qrStatus.textContent = "QR generator library could not load. Check your internet connection and try again.";
    return;
  }
  qrBox.innerHTML = "";
  new QRCode(qrBox, { text: parsed.href, width: 220, height: 220, colorDark: "#071326", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.H });
  qrReady = true;
  qrDownload.disabled = false;
  qrStatus.textContent = "QR code created. Scan it with your phone camera to test the link.";
});

qrDownload.addEventListener("click", () => {
  if (!qrReady) return;
  const canvas = qrBox.querySelector("canvas");
  const image = qrBox.querySelector("img");
  const dataUrl = canvas ? canvas.toDataURL("image/png") : (image ? image.src : null);
  if (!dataUrl) { qrStatus.textContent = "QR image is not ready yet. Generate it again."; return; }
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "ChargeX-Website-QR.png";
  link.click();
});

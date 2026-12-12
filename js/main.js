const form = document.querySelector("#contacto form");
const msg = document.createElement("p");
form?.after(msg);

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const correo = form.querySelector("#correo")?.value.trim();
  msg.textContent = correo ? `Enviado para ${correo}.` : "Ingresa tu correo.";
  if (correo) form.reset();
});
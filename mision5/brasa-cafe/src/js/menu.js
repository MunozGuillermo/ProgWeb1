// Menú móvil (script clásico: funciona también abriendo index.html con file://)
function iniciarMenu() {
  const boton = document.getElementById("menu-btn");
  const menu = document.getElementById("menu-movil");
  if (!boton || !menu) return;

  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("hidden") === false;
    menu.classList.toggle("flex", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
  });
}

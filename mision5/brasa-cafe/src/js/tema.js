// Modo oscuro: alterna la clase .dark y recuerda la elección
function iniciarTema() {
  const boton = document.getElementById("tema-btn");
  if (!boton) return;

  boton.addEventListener("click", () => {
    const oscuro = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    } catch (e) {}
  });
}

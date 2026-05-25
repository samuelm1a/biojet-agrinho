const botaoTema = document.getElementById("temaBtn");

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "Modo claro";
  } else {
    botaoTema.textContent = "Modo escuro";
  }
});

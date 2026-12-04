
const abrirSobre = document.getElementById("abrirSobre");
const modalSobre = document.getElementById("modalSobre");
const fecharSobre = document.getElementById("fecharSobre");

function abrirJanelaSobre(event) {
  event.preventDefault();

  modalSobre.hidden = false;
  document.body.style.overflow = "hidden";

  fecharSobre.focus();
}

function fecharJanelaSobre() {
  modalSobre.hidden = true;
  document.body.style.overflow = "";

  abrirSobre.focus();
}

abrirSobre.addEventListener("click", abrirJanelaSobre);

fecharSobre.addEventListener("click", fecharJanelaSobre);

modalSobre.addEventListener("click", function(event) {
  if (event.target === modalSobre) {
    fecharJanelaSobre();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && !modalSobre.hidden) {
    fecharJanelaSobre();
  }
});

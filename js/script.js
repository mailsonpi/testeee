const formulario = document.getElementById("formularioLeads");
const dataNascimento = document.getElementById("dataNascimento");
const botaoEnviar = document.getElementById("botaoEnviar");

function definirDataMaxima() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  dataNascimento.max = `${ano}-${mes}-${dia}`;
}

definirDataMaxima();

formulario.addEventListener("submit", function (evento) {
  if (!formulario.checkValidity()) {
    evento.preventDefault();
    formulario.reportValidity();
    return;
  }

  botaoEnviar.disabled = true;
  botaoEnviar.innerHTML =
    '<span class="botao-icone">➤</span> ENVIANDO...';
});

window.addEventListener("pageshow", function () {
  botaoEnviar.disabled = false;
  botaoEnviar.innerHTML =
    '<span class="botao-icone">➤</span> ENVIAR INFORMAÇÕES';
});

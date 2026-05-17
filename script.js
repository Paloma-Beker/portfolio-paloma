// Seleciona o formulário e o elemento que exibirá a mensagem de sucesso
const form = document.getElementById("contact-form");
const mensagemSucesso = document.getElementById("mensagem-sucesso");

// Adiciona um evento ao enviar o formulário
form.addEventListener("submit", function (event) {
  // Impede o envio real do formulário
  event.preventDefault();

  // Captura os valores dos campos
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  // Expressão regular para validar e-mail
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validação dos campos
  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  // Validação do e-mail
  if (!emailValido.test(email)) {
    alert("Por favor, informe um e-mail válido.");
    return;
  }

  // Exibe mensagem de sucesso
  mensagemSucesso.textContent = "Mensagem enviada com sucesso!";

  // Limpa os campos do formulário
  form.reset();
});
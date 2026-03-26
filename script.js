function fazerLogin() {
  const usuarioDigitado = document.getElementById("usuario").value;
  const senhaDigitada = document.getElementById("senha").value;
  const elementoMensagem = document.getElementById("mensagem");

  const usuarioCorreto = "admin";
  const senhaCorreta = "1234";

  if (usuarioDigitado === usuarioCorreto) {
    if (senhaDigitada === senhaCorreta) {
      elementoMensagem.innerText = "Login bem-sucedido!";
      elementoMensagem.style.color = "green";
    } else {
      elementoMensagem.innerText = "Senha incorreta!";
      elementoMensagem.style.color = "orange";
    }
  } else {
    elementoMensagem.innerText = "Usuário não encontrado!";
    elementoMensagem.style.color = "red";
  }
}

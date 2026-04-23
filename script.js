function login(usuario, senha) {
  const usuario = usuarios.find(u => u.usuario === usuario && u.senha === senha);

  if (usuario) {
    console.log("Login OK:", usuario.nome);
  } else {
    console.log("Email ou senha inválidos");
  }
}
function inicio(){
    window.location.href = "inicio.html";
}
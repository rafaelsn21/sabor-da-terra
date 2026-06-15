function realizarLogin(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.senha === senha
    );

    if (usuarioEncontrado) {
        alert("Login realizado com sucesso!");
        window.location.href = "inicial.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
}
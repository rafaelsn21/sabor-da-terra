function cadastrar(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioExiste = usuarios.find(u => u.usuario === usuario);

    if (usuarioExiste) {
        alert("Este usuário já está cadastrado!");
        return;
    }

    usuarios.push({
        nome,
        usuario,
        senha
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");

    window.location.href = "cadastro2.html";
}
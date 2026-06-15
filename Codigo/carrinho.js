let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let listaCarrinho = document.getElementById("lista-carrinho");

let total = 0;

carrinho.forEach(produto => {

    let item = document.createElement("div");

    item.classList.add("item-carrinho");

    item.innerHTML = `
        <img src="${produto.imagem}">
        
        <h3>${produto.nome}</h3>

        <p>Quantidade: ${produto.quantidade}</p>

        <p>Preço unitário: 
        R$ ${produto.preco.toFixed(2)}</p>

        <p>Subtotal:
        R$ ${(produto.preco * produto.quantidade).toFixed(2)}</p>

        <button onclick="removerItem('${produto.nome}')">Remover</button>

        <hr>
    `;

    listaCarrinho.appendChild(item);

    total += produto.preco * produto.quantidade;
});

document.getElementById("total").innerHTML =
`Total: R$ ${total.toFixed(2)}`;

// Envio de valor
const inputTotal = document.getElementById("input-total-final");
if (inputTotal) {
    inputTotal.value = total.toFixed(2);
}

// Botão "remover"
function removerItem(nome) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho = carrinho.filter(
        produto => produto.nome !== nome
    );

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    location.reload();
}
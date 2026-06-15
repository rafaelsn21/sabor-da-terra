function adicionarCarrinho(imagem, nome, preco) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    let produtoExistente = carrinho.find(produto => produto.nome === nome);
    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({
            imagem: imagem,
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert(nome + " foi adicionado ao carrinho!");
}

// Alerta
alert('Bem-vindo à nossa página de produtos!');

// Filtro de itens
function filtrar(categoria) {
  const itens = document.querySelectorAll('.item');
  const botoes = document.querySelectorAll('.btn');

  // Atualiza o botão ativo com base no atributo passado na função
  botoes.forEach(btn => {
    // Normaliza o texto do botão (ex: "Pães" vira "paes")
    const textoBotao = btn.textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    if (textoBotao === categoria) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Filtra os itens na tela
  itens.forEach(item => {
    if (categoria === 'todos' || item.classList.contains(categoria)) {
      item.classList.remove('ocultar');
    } else {
      item.classList.add('ocultar');
    }
  });
}

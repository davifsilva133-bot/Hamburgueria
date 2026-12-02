const lanches = [
  { nome: "Hambúrguer Clássico", preco: "R$ 15,00", imagem: "hamburge.jpg", descricao: "Pão macio, hambúrguer suculento, queijo, alface e tomate. Um clássico feito na hora." },
  { nome: "Hambúrguer Vegano", preco: "R$ 18,00", imagem: "939704278518645062.jpg", descricao: "Uma opção sem carne, preparada com ingredientes vegetais e acompanhamentos frescos." },
  { nome: "Hambúrguer com Queijo", preco: "R$ 16,00", imagem: "1039839001494957619.jpg", descricao: "Hambúrguer grelhado com queijo derretido, pão tostado e molho da casa." }
];

const trilho = document.querySelector(".roleta-cardapio");
if (trilho) {
  lanches.forEach((lanche, indice) => {
    const link = document.createElement("a");
    link.className = "cartao-lanche";
    link.href = `detalhes.html?lanche=${indice}`;
    link.setAttribute("aria-label", `Ver detalhes de ${lanche.nome}`);
    const imagem = document.createElement("img");
    imagem.src = lanche.imagem;
    imagem.alt = lanche.nome;
    const nome = document.createElement("span");
    nome.className = "nome-lanche";
    nome.textContent = lanche.nome;
    link.append(imagem, nome);
    trilho.appendChild(link);
  });
}

const painelDetalhes = document.querySelector("#detalhe-lanche");
if (painelDetalhes) {
  const indice = Number(new URLSearchParams(window.location.search).get("lanche"));
  const lanche = lanches[indice];
  if (lanche) {
    document.title = lanche.nome + " | Hamburgueria";
    painelDetalhes.innerHTML = `<img class="foto-detalhe" src="${lanche.imagem}" alt="${lanche.nome}"><div class="texto-detalhe"><p class="etiqueta-detalhe">FEITO NA HORA</p><h1>${lanche.nome}</h1><p class="descricao-detalhe">${lanche.descricao}</p><p class="preco-detalhe">${lanche.preco}</p><p class="info-detalhe">Acompanha molho da casa. Consulte nossa equipe sobre ingredientes e possíveis alergênicos.</p><a class="botao-voltar" href="index.html#cardapio">Voltar ao cardápio</a></div>`;
  } else {
    painelDetalhes.innerHTML = '<h1>Lanche não encontrado</h1><a class="botao-voltar" href="index.html#cardapio">Voltar ao cardápio</a>';
  }
}

if (trilho) {
  const atualizarDestaque = () => {
    const centroTrilho = trilho.getBoundingClientRect().left + trilho.clientWidth / 2;
    let maisProximo = null;
    let menorDistancia = Infinity;
    trilho.querySelectorAll(".cartao-lanche").forEach((cartao) => {
      const caixa = cartao.getBoundingClientRect();
      const distancia = Math.abs(caixa.left + caixa.width / 2 - centroTrilho);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        maisProximo = cartao;
      }
    });
    trilho.querySelectorAll(".cartao-lanche").forEach((cartao) => {
      cartao.classList.toggle("ativo", cartao === maisProximo);
    });
  };
  trilho.addEventListener("scroll", atualizarDestaque, { passive: true });
  window.addEventListener("resize", atualizarDestaque);
  atualizarDestaque();
}
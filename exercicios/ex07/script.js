// Ex07 — sort e métodos avançados de array
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const imoveis = [
    { id: 1, nome: "Casa 3 quartos",      bairro: "Barra do Riacho", preco: 320000 },
    { id: 2, nome: "Apartamento 2 qtos",  bairro: "Centro",          preco: 185000 },
    { id: 3, nome: "Terreno 500m²",       bairro: "Santa Cruz",      preco: 95000  },
    { id: 4, nome: "Casa de praia",       bairro: "Barra do Riacho", preco: 480000 },
    { id: 5, nome: "Kitnet",              bairro: "Centro",          preco: 75000  },
    { id: 6, nome: "Chácara",            bairro: "Zona Rural",       preco: 220000 },
  ];

  const listaEl = document.querySelector("#lista-imoveis");
  const verificacoesEl = document.querySelector("#verificacoes");

  const renderizar = (lista) => {
    listaEl.innerHTML = lista.map(im => `
      <li class="imovel">
        <div><strong>${im.nome}</strong><br><small>${im.bairro}</small></div>
        <span class="preco">${im.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
      </li>
    `).join("");
  };

  // Renderiza inicial
  renderizar(imoveis);

  // TODO 1: Botão ordenar menor preço — use .sort() com comparadora
  // document.querySelector("#btn-menor").addEventListener("click", () => {
  //   const ordenado = [...imoveis].sort((a, b) => a.preco - b.preco);
  //   renderizar(ordenado);
  // });

  // TODO 2: Botão ordenar maior preço
  // document.querySelector("#btn-maior").addEventListener("click", () => { ... });

  // TODO 3: Botão ordenar A-Z — comparando strings
  // document.querySelector("#btn-az").addEventListener("click", () => {
  //   const ordenado = [...imoveis].sort((a, b) => a.nome.localeCompare(b.nome));
  //   renderizar(ordenado);
  // });

  // TODO 4: Verificações com some(), every(), includes()
  // const algumAbaixo100k = imoveis.some(im => im.preco < 100000);
  // const todosMaisde50k  = imoveis.every(im => im.preco > 50000);
  // const bairros = imoveis.map(im => im.bairro);
  // const temCentro = bairros.includes("Centro");

  // verificacoesEl.innerHTML = `
  //   Algum abaixo de R$100k: ${algumAbaixo100k ? "Sim" : "Não"}<br>
  //   Todos acima de R$50k: ${todosMaisde50k ? "Sim" : "Não"}<br>
  //   Tem imóvel no Centro: ${temCentro ? "Sim" : "Não"}
  // `;
});

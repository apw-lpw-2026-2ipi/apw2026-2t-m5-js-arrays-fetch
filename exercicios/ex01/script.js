// Ex01 — map, filter e find
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  // Dados do supermercado
  const produtos = [
    { id: 1, nome: "Arroz 5kg",       preco: 29.90, promocao: true  },
    { id: 2, nome: "Feijão 1kg",      preco: 8.50,  promocao: false },
    { id: 3, nome: "Óleo de Soja 900ml", preco: 7.90, promocao: true },
    { id: 4, nome: "Macarrão 500g",   preco: 4.20,  promocao: false },
    { id: 5, nome: "Leite Integral",  preco: 5.80,  promocao: true  },
    { id: 6, nome: "Café Extraforte", preco: 12.90, promocao: false },
  ];

  const listaTodos = document.querySelector("#lista-todos");
  const listaPromocao = document.querySelector("#lista-promocao");
  const produtoEncontrado = document.querySelector("#produto-encontrado");

  // TODO 1: Use .map() para criar um array com os preços formatados
  // const produtosFormatados = produtos.map(p => ({
  //   ...p,
  //   precoFormatado: p.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
  // }));

  // TODO 2: Renderize todos os produtos usando .map() + .join() ou forEach
  // listaTodos.innerHTML = produtosFormatados.map(p => `
  //   <li class="produto-card ${p.promocao ? 'promocao' : ''}">
  //     <strong>${p.nome}</strong>
  //     <p class="preco">${p.precoFormatado}</p>
  //   </li>
  // `).join("");

  // TODO 3: Use .filter() para pegar apenas os produtos em promoção
  // const emPromocao = produtos.filter(p => p.promocao);
  // listaPromocao.innerHTML = emPromocao.map(p => `...`).join("");

  // TODO 4: Use .find() para encontrar um produto pelo id
  // const encontrado = produtos.find(p => p.id === 3);
  // produtoEncontrado.textContent = encontrado
  //   ? `Encontrado: ${encontrado.nome} — R$ ${encontrado.preco}`
  //   : "Produto não encontrado";
});

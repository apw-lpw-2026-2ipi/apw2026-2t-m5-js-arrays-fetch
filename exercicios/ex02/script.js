// Ex02 — reduce e forEach
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const vendas = [
    { produto: "Pão Francês (10un)", preco: 8.00,  qtd: 3  },
    { produto: "Bolo de Cenoura",    preco: 25.00, qtd: 1  },
    { produto: "Croissant",          preco: 5.50,  qtd: 6  },
    { produto: "Pão de Queijo",      preco: 3.00,  qtd: 12 },
    { produto: "Café com Leite",     preco: 7.00,  qtd: 8  },
    { produto: "Sonho",              preco: 4.50,  qtd: 5  },
  ];

  const listaVendas = document.querySelector("#lista-vendas");
  const totalCard = document.querySelector("#total-card");

  // TODO 1: Use .forEach() para renderizar cada item na lista
  // vendas.forEach(venda => {
  //   const subtotal = venda.preco * venda.qtd;
  //   listaVendas.innerHTML += `
  //     <li>
  //       <span>${venda.produto} (${venda.qtd}x)</span>
  //       <span>R$ ${subtotal.toFixed(2)}</span>
  //     </li>
  //   `;
  // });

  // TODO 2: Use .reduce() para calcular o total de vendas
  // const total = vendas.reduce((acumulador, venda) => {
  //   return acumulador + (venda.preco * venda.qtd);
  // }, 0);

  // TODO 3: Exiba o total formatado
  // totalCard.textContent = `Total do dia: ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
});

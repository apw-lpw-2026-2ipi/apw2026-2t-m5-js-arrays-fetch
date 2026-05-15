// Ex09 — Filtro e busca em tempo real
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const produtos = [
    { nome: "Azulejo Caju 20x20",       categoria: "Azulejo" },
    { nome: "Piso Madeira Natural",      categoria: "Piso"    },
    { nome: "Azulejo Arabesco",          categoria: "Azulejo" },
    { nome: "Porcelanato Marmore",       categoria: "Piso"    },
    { nome: "Revestimento Tijolinho",    categoria: "Parede"  },
    { nome: "Pastilha Cristal Azul",     categoria: "Parede"  },
    { nome: "Piso Cimento Queimado",     categoria: "Piso"    },
    { nome: "Azulejo Metrô Branco",      categoria: "Azulejo" },
    { nome: "Cerâmica Rústica Bege",     categoria: "Piso"    },
    { nome: "Revestimento 3D Ondas",     categoria: "Parede"  },
  ];

  const campoBusca = document.querySelector("#busca");
  const listaEl = document.querySelector("#lista-produtos");
  const contagemEl = document.querySelector("#contagem");

  // TODO 1: Crie uma função para renderizar a lista filtrada
  // const renderizar = (lista) => {
  //   contagemEl.textContent = `${lista.length} produto(s) encontrado(s)`;
  //   if (lista.length === 0) {
  //     listaEl.innerHTML = '<li class="sem-resultado">Nenhum produto encontrado.</li>';
  //     return;
  //   }
  //   listaEl.innerHTML = lista.map(p => `
  //     <li class="prod">
  //       <strong>${p.nome}</strong>
  //       <span class="cat">${p.categoria}</span>
  //     </li>
  //   `).join("");
  // };

  // Renderiza todos ao iniciar
  // renderizar(produtos);

  // TODO 2: Ouça o evento "input" no campo de busca
  // campoBusca.addEventListener("input", () => {
  //   const termo = campoBusca.value.toLowerCase();

  //   // TODO 3: Use .filter() + .toLowerCase() + .includes()
  //   // const filtrados = produtos.filter(p =>
  //   //   p.nome.toLowerCase().includes(termo) ||
  //   //   p.categoria.toLowerCase().includes(termo)
  //   // );

  //   // renderizar(filtrados);
  // });
});

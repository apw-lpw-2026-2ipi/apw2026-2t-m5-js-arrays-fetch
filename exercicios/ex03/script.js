// Ex03 — Spread, rest e destructuring
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const clientesAracruz = [
    { nome: "João Silva",   cidade: "Aracruz", area: "Trabalhista" },
    { nome: "Ana Costa",    cidade: "Aracruz", area: "Civil"       },
    { nome: "Pedro Lima",   cidade: "Aracruz", area: "Empresarial" },
  ];
  const clientesColatina = [
    { nome: "Maria Souza",  cidade: "Colatina", area: "Família"   },
    { nome: "Carlos Neto",  cidade: "Colatina", area: "Trabalhista"},
  ];

  // TODO 1: Use spread (...) para combinar os dois arrays em um só
  // const todosClientes = [...clientesAracruz, ...clientesColatina];
  // document.querySelector("#lista-combinada").textContent =
  //   todosClientes.map(c => `${c.nome} — ${c.cidade}`).join("\n");

  // TODO 2: Use destructuring de array para extrair o primeiro e o resto
  // const [primeiro, segundo, ...demais] = todosClientes;
  // document.querySelector("#destructuring-array").textContent =
  //   `Primeiro: ${primeiro.nome}\nSegundo: ${segundo.nome}\nDemais: ${demais.length} clientes`;

  // TODO 3: Use destructuring de objeto para extrair nome e área
  // const { nome, area } = primeiro;
  // document.querySelector("#destructuring-obj").textContent =
  //   `Nome: ${nome}\nÁrea: ${area}`;
});

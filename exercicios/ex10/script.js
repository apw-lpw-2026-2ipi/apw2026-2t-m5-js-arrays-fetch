// Ex10 — Mini-app Fetch + DOM completo
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.querySelector("#status");
  const gridEl = document.querySelector("#grid-especies");
  const buscaEl = document.querySelector("#busca");
  const spinner = document.querySelector("#spinner");

  let dadosOriginais = [];

  // TODO 1: Função async para buscar dados com try/catch
  // const buscarDados = async () => {
  //   spinner.style.display = "block";
  //   gridEl.innerHTML = "";
  //   statusEl.textContent = "Carregando..."; // ← texto "carregando"
  //   statusEl.className = "";

  //   try {
  //     const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
  //     const dados = await response.json();

  //     // Simula dados de espécies usando os campos da API
  //     dadosOriginais = dados.map(d => ({
  //       id: d.id,
  //       especie: `Espécie #${d.id}`,
  //       descricao: d.body.slice(0, 80) + "...",
  //       titulo: d.title
  //     }));

  //     statusEl.textContent = `${dadosOriginais.length} registros carregados.`;
  //     renderizar(dadosOriginais);

  //   } catch (erro) {
  //     statusEl.textContent = `Erro ao buscar dados: ${erro.message}`; // ← texto "erro"
  //     statusEl.className = "erro";
  //   } finally {
  //     spinner.style.display = "none";
  //   }
  // };

  // TODO 2: Função para renderizar os cards no DOM
  // const renderizar = (lista) => {
  //   if (lista.length === 0) {
  //     gridEl.innerHTML = "<p>Nenhum registro encontrado.</p>";
  //     return;
  //   }
  //   gridEl.innerHTML = lista.map(item => `
  //     <div class="card">
  //       <h3>${item.especie}</h3>
  //       <p>${item.descricao}</p>
  //     </div>
  //   `).join("");
  // };

  // TODO 3: Filtro em tempo real com .filter()
  // buscaEl.addEventListener("input", () => {
  //   const termo = buscaEl.value.toLowerCase();
  //   const filtrados = dadosOriginais.filter(item =>
  //     item.especie.toLowerCase().includes(termo) ||
  //     item.descricao.toLowerCase().includes(termo)
  //   );
  //   renderizar(filtrados);
  //   statusEl.textContent = `${filtrados.length} resultado(s) para "${buscaEl.value}"`;
  // });

  // TODO 4: Botão buscar
  // document.querySelector("#btn-buscar").addEventListener("click", buscarDados);
});

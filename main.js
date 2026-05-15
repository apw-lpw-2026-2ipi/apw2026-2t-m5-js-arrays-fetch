// VivaAracruz — Portal de Eventos
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do PROJETO-M5.md

document.addEventListener("DOMContentLoaded", () => {

  // ── Seleção de elementos ──────────────────────────────
  const statusEl   = document.querySelector("#status");
  const gridEl     = document.querySelector("#grid-eventos");
  const destaquesEl = document.querySelector("#destaques");
  const buscaEl    = document.querySelector("#busca");
  const btnAtualizar = document.querySelector("#btn-atualizar");

  const URL_EVENTOS = "https://jsonplaceholder.typicode.com/posts?_limit=12";

  let eventosOriginais = [];

  // ── Função utilitária para mapear dados da API ────────
  const mapearEvento = (d) => ({
    id: d.id,
    titulo: d.title,
    categoria: ["Música", "Teatro", "Feira", "Esporte"][d.id % 4],
    data: `${10 + (d.id % 20)}/06/2026`,
    descricao: d.body.slice(0, 60) + "...",
  });

  // ── Função para buscar os eventos ────────────────────
  // TODO 1: Implemente a função async buscarEventos() com try/catch
  // const buscarEventos = async () => {
  //   statusEl.className = "status-carregando";
  //   statusEl.textContent = "Carregando eventos...";

  //   try {
  //     const response = await fetch(URL_EVENTOS);
  //     const dados = await response.json();

  //     eventosOriginais = dados.map(mapearEvento);

  //     statusEl.className = "status-ok";
  //     statusEl.textContent = `${eventosOriginais.length} eventos carregados.`;

  //     renderizarDestaques(eventosOriginais.slice(0, 3));
  //     renderizarEventos(eventosOriginais);

  //   } catch (erro) {
  //     statusEl.className = "status-erro";
  //     statusEl.textContent = `Erro ao carregar eventos: ${erro.message}`;
  //   }
  // };

  // ── Funções de renderização ───────────────────────────
  // TODO 2: Renderizar destaques (slice dos 3 primeiros)
  // const renderizarDestaques = (eventos) => {
  //   destaquesEl.innerHTML = eventos.map(e => `
  //     <div class="card-destaque">
  //       <span class="categoria">${e.categoria}</span>
  //       <h3>${e.titulo}</h3>
  //       <p class="data">📅 ${e.data}</p>
  //     </div>
  //   `).join("");
  // };

  // TODO 3: Renderizar grid de eventos
  // const renderizarEventos = (eventos) => {
  //   if (eventos.length === 0) {
  //     gridEl.innerHTML = '<p class="sem-resultado">Nenhum evento encontrado.</p>';
  //     return;
  //   }
  //   gridEl.innerHTML = eventos.map(e => `
  //     <div class="card-evento">
  //       <span class="badge">${e.categoria}</span>
  //       <h3>${e.titulo}</h3>
  //       <p class="data-evento">📅 ${e.data}</p>
  //       <p class="descricao">${e.descricao}</p>
  //     </div>
  //   `).join("");
  // };

  // ── Filtro em tempo real ──────────────────────────────
  // TODO 4: Filtre os eventos ao digitar na busca
  // buscaEl.addEventListener("input", () => {
  //   const termo = buscaEl.value.toLowerCase();
  //   const filtrados = eventosOriginais.filter(e =>
  //     e.titulo.toLowerCase().includes(termo) ||
  //     e.categoria.toLowerCase().includes(termo)
  //   );
  //   renderizarEventos(filtrados);
  //   statusEl.textContent = `${filtrados.length} evento(s) encontrado(s)`;
  // });

  // ── Botão atualizar ───────────────────────────────────
  // btnAtualizar.addEventListener("click", buscarEventos);

  // Carrega ao iniciar
  // buscarEventos();
});

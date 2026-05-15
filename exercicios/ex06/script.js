// Ex06 — try/catch com fetch
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const conteudo = document.querySelector("#conteudo");

  // TODO 1: Crie uma função async que usa try/catch
  // const buscarDados = async (url) => {
  //   conteudo.className = "carregando";
  //   conteudo.textContent = "Buscando dados...";

  //   try {
  //     // TODO 2: Faça o fetch dentro do try
  //     // const response = await fetch(url);
  //     // const dados = await response.json();

  //     // TODO 3: Exiba os dados com sucesso
  //     // conteudo.className = "sucesso";
  //     // conteudo.innerHTML = `<ul class="dados">${dados.slice(0, 5).map(d => `<li>${d.title || d.name}</li>`).join("")}</ul>`;

  //   } catch (erro) {
  //     // TODO 4: Exiba mensagem de erro amigável
  //     // conteudo.className = "erro";
  //     // conteudo.innerHTML = `⚠️ Erro ao buscar dados: <strong>${erro.message}</strong><br>Tente novamente mais tarde.`;
  //   }
  // };

  // Botão que funciona
  // document.querySelector("#btn-buscar").addEventListener("click", () => {
  //   buscarDados("https://jsonplaceholder.typicode.com/todos?_limit=5");
  // });

  // Botão que simula erro (URL inválida)
  // document.querySelector("#btn-erro").addEventListener("click", () => {
  //   buscarDados("https://url-invalida-que-nao-existe.xyz/dados");
  // });
});

// Ex04 — fetch() básico com .then()
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const status = document.querySelector("#status");
  const listaPosts = document.querySelector("#lista-posts");

  const URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

  // TODO 1: Use fetch() com .then() para buscar os posts
  // fetch(URL)
  //   .then(response => response.json())  // converte para JSON
  //   .then(posts => {
  //     // TODO 2: Atualize o status
  //     // status.textContent = `${posts.length} posts carregados!`;
  //     // status.style.background = "#f0fdf4";

  //     // TODO 3: Renderize os posts no DOM usando .map() e template literal
  //     // listaPosts.innerHTML = posts.map(post => `
  //     //   <li class="post-card">
  //     //     <h3>${post.title}</h3>
  //     //     <p>${post.body}</p>
  //     //   </li>
  //     // `).join("");
  //   })
  //   .catch(erro => {
  //     // TODO 4: Exiba uma mensagem de erro amigável
  //     // status.textContent = `Erro ao buscar dados: ${erro.message}`;
  //     // status.style.background = "#fee2e2";
  //   });
});

// Ex08 — Promise.all
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const status = document.querySelector("#status");
  const listaPosts = document.querySelector("#lista-posts");
  const listaUsers = document.querySelector("#lista-users");

  const URL_POSTS = "https://jsonplaceholder.typicode.com/posts?_limit=3";
  const URL_USERS = "https://jsonplaceholder.typicode.com/users?_limit=3";

  // TODO 1: Crie uma função async que usa Promise.all
  // const buscarParalelo = async () => {
  //   status.textContent = "Buscando dados em paralelo...";

  //   try {
  //     // TODO 2: Use Promise.all para fazer as duas requisições ao mesmo tempo
  //     // const [resPosts, resUsers] = await Promise.all([
  //     //   fetch(URL_POSTS),
  //     //   fetch(URL_USERS)
  //     // ]);

  //     // TODO 3: Converta ambas as respostas para JSON
  //     // const [posts, users] = await Promise.all([
  //     //   resPosts.json(),
  //     //   resUsers.json()
  //     // ]);

  //     // TODO 4: Exiba os dados
  //     // status.textContent = `Carregado: ${posts.length} posts e ${users.length} usuários`;
  //     // listaPosts.innerHTML = posts.map(p => `<li>${p.title}</li>`).join("");
  //     // listaUsers.innerHTML = users.map(u => `<li>${u.name} — ${u.email}</li>`).join("");

  //   } catch (erro) {
  //     // TODO 5: Trate o erro
  //     // status.textContent = `Erro: ${erro.message}`;
  //   }
  // };

  // document.querySelector("#btn-buscar").addEventListener("click", buscarParalelo);
});

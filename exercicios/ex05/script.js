// Ex05 — async/await com fetch
// APW 2026 — M5: Arrays e Fetch API
//
// TODO: Implemente conforme os critérios do README.md

document.addEventListener("DOMContentLoaded", () => {
  const status = document.querySelector("#status");
  const listaUsers = document.querySelector("#lista-users");

  // TODO 1: Crie uma função async para buscar os usuários
  // const buscarUsuarios = async () => {
  //   status.textContent = "Carregando...";

  //   // TODO 2: Use await para esperar o fetch
  //   // const response = await fetch("https://jsonplaceholder.typicode.com/users");

  //   // TODO 3: Use await para converter a resposta em JSON
  //   // const usuarios = await response.json();

  //   // TODO 4: Atualize o status e renderize os usuários
  //   // status.textContent = `${usuarios.length} usuários carregados`;
  //   // listaUsers.innerHTML = usuarios.map(u => `
  //   //   <li class="user-card">
  //   //     <div class="avatar">${u.name[0]}</div>
  //   //     <div class="user-info">
  //   //       <h3>${u.name}</h3>
  //   //       <p>${u.email} | ${u.company.name}</p>
  //   //     </div>
  //   //   </li>
  //   // `).join("");
  // };

  // TODO 5: Chame a função
  // buscarUsuarios();
});

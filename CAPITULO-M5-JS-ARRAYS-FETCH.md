# Módulo 5 — JavaScript: Arrays e Fetch API

**APW 2026 — 2º Trimestre**

---

## Aula 1 — Métodos de Array: map, filter, reduce

### Por que usar métodos de array?

Em vez de escrever `for` loops manualmente, JavaScript tem métodos poderosos que tornam o código mais legível e expressivo.

### map — transformar cada elemento

```javascript
const precos = [10, 25, 7, 48];

// Multiplica cada preço por 1.1 (aplica 10% de aumento)
const reajustados = precos.map(p => p * 1.1);
console.log(reajustados); // [11, 27.5, 7.7, 52.8]

// Transformar array de objetos
const produtos = [
  { nome: "Arroz", preco: 8.50 },
  { nome: "Feijão", preco: 6.90 },
];
const cards = produtos.map(p => `<div>${p.nome}: R$${p.preco}</div>`);
```

### filter — selecionar elementos

```javascript
const notas = [4, 7, 9, 3, 8, 5, 6];

// Pega apenas notas aprovadas (>= 6)
const aprovadas = notas.filter(n => n >= 6);
console.log(aprovadas); // [7, 9, 8, 6]

// Filtrar objetos
const produtos = [
  { nome: "Camiseta", preco: 50, emEstoque: true  },
  { nome: "Calça",    preco: 120, emEstoque: false },
  { nome: "Tênis",    preco: 200, emEstoque: true  },
];
const disponiveis = produtos.filter(p => p.emEstoque);
```

### find — encontrar um elemento

```javascript
const usuarios = [
  { id: 1, nome: "Ana" },
  { id: 2, nome: "Bruno" },
  { id: 3, nome: "Carla" },
];

const usuario = usuarios.find(u => u.id === 2);
console.log(usuario); // { id: 2, nome: "Bruno" }
// Retorna undefined se não encontrar
```

### reduce — acumular um valor

```javascript
const vendas = [100, 250, 80, 430, 75];

// Soma todos os valores (acumulador começa em 0)
const total = vendas.reduce((acum, valor) => acum + valor, 0);
console.log(total); // 935

// Contar ocorrências
const frutas = ["maçã", "banana", "maçã", "laranja", "banana", "maçã"];
const contagem = frutas.reduce((acum, fruta) => {
  acum[fruta] = (acum[fruta] || 0) + 1;
  return acum;
}, {});
// { maçã: 3, banana: 2, laranja: 1 }
```

---

## Aula 2 — Spread, Destructuring e sort

### Spread operator (`...`)

```javascript
// Clonar um array (sem modificar o original)
const original = [1, 2, 3];
const copia = [...original];

// Combinar arrays
const a = [1, 2, 3];
const b = [4, 5, 6];
const combinado = [...a, ...b]; // [1, 2, 3, 4, 5, 6]

// Clonar e modificar objeto
const produto = { nome: "Camiseta", preco: 50 };
const comDesconto = { ...produto, preco: 40 }; // preco é sobrescrito
```

### Destructuring

```javascript
// Array
const [primeiro, segundo, ...demais] = [10, 20, 30, 40, 50];
console.log(primeiro); // 10
console.log(demais);   // [30, 40, 50]

// Objeto
const { nome, email, cidade = "Aracruz" } = usuario; // cidade tem padrão
console.log(nome, email, cidade);

// Em parâmetros de função
const saudar = ({ nome, cidade }) => `Olá, ${nome} de ${cidade}!`;
```

### sort — ordenar arrays

```javascript
const nomes = ["Carlos", "Ana", "Bruno", "Diana"];
nomes.sort(); // ['Ana', 'Bruno', 'Carlos', 'Diana'] — ordena strings

// IMPORTANTE: sort() modifica o array original
// Para não modificar, use spread:
const ordenado = [...nomes].sort();

// Ordenar números (sort sem comparadora ordena como string!)
const nums = [10, 2, 5, 1, 20];
nums.sort((a, b) => a - b); // crescente: [1, 2, 5, 10, 20]
nums.sort((a, b) => b - a); // decrescente: [20, 10, 5, 2, 1]

// Ordenar objetos por propriedade
const produtos = [{ preco: 50 }, { preco: 20 }, { preco: 80 }];
const ordenados = [...produtos].sort((a, b) => a.preco - b.preco);
```

---

## Aula 3 — fetch e Promises

### fetch() com .then()

```javascript
// fetch retorna uma Promise
fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
  .then(response => response.json())  // converte Response → objeto JS
  .then(posts => {
    // posts é o array de dados
    console.log(posts);
    document.querySelector("#lista").innerHTML =
      posts.map(p => `<li>${p.title}</li>`).join("");
  })
  .catch(erro => {
    console.error("Deu ruim:", erro);
    document.querySelector("#status").textContent = "Erro ao carregar dados.";
  });
```

### async/await — sintaxe moderna

```javascript
// async/await é açúcar sintático sobre Promises
const carregarDados = async () => {
  const response = await fetch("https://api.exemplo.com/dados");
  const dados = await response.json();
  console.log(dados);
};

// Equivale EXATAMENTE ao exemplo com .then() acima
```

---

## Aula 4 — async/await com try/catch e Promise.all

### try/catch — tratamento de erros

```javascript
const buscarUsuarios = async () => {
  const statusEl = document.querySelector("#status");
  statusEl.textContent = "Carregando...";

  try {
    const response = await fetch("https://api.exemplo.com/usuarios");

    // Verificar se a resposta foi bem-sucedida
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const usuarios = await response.json();
    statusEl.textContent = `${usuarios.length} usuários carregados`;

    document.querySelector("#lista").innerHTML =
      usuarios.map(u => `<li>${u.name} — ${u.email}</li>`).join("");

  } catch (erro) {
    statusEl.textContent = `Erro: ${erro.message}`;
    statusEl.style.color = "red";
  }
};
```

### Promise.all — requisições em paralelo

```javascript
// SEM Promise.all: requisições em série (mais lento)
const posts = await fetch(URL_POSTS).then(r => r.json());   // espera
const users = await fetch(URL_USERS).then(r => r.json());   // espera

// COM Promise.all: requisições em paralelo (mais rápido!)
const [resPosts, resUsers] = await Promise.all([
  fetch(URL_POSTS),
  fetch(URL_USERS)
]);
const [posts, users] = await Promise.all([
  resPosts.json(),
  resUsers.json()
]);
// posts e users chegam ao mesmo tempo!
```

### Pipeline completo: fetch + map + filter

```javascript
const buscarEFiltrar = async () => {
  try {
    const response = await fetch("https://api.exemplo.com/produtos");
    const todos = await response.json();

    // Filtrar apenas os disponíveis
    const disponiveis = todos.filter(p => p.emEstoque);

    // Mapear para HTML
    document.querySelector("#lista").innerHTML =
      disponiveis.map(p => `
        <div class="card">
          <h3>${p.nome}</h3>
          <p>R$ ${p.preco.toFixed(2)}</p>
        </div>
      `).join("");

  } catch (erro) {
    document.querySelector("#erro").textContent = erro.message;
  }
};
```

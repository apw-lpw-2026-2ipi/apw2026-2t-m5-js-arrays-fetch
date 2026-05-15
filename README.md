# M5 — JavaScript: Arrays e Fetch API

**APW 2026 — 2º Trimestre | EEEFM Narceu de Paiva Filho / IFES Campus Aracruz**

---

## Objetivo do módulo

Dominar os métodos funcionais de array (`map`, `filter`, `reduce`, `sort`) e consumir APIs externas com `fetch`, `async/await` e tratamento de erros com `try/catch`.

---

## Pré-requisitos

- M4 (JavaScript DOM) concluído
- Familiaridade com arrow functions e template literals

---

## Como usar no Codespaces

1. Clique em **Code → Codespaces → Create codespace on main**
2. Aguarde o ambiente iniciar (~1 min)
3. Abra um exercício: `exercicios/ex01/index.html`
4. Clique em **Go Live** para abrir com Live Server
5. Edite `script.js` — o navegador atualiza automaticamente
6. Para testar: `python tests/test_m5.py`

> **Nota:** Os exercícios ex04–ex10 fazem chamadas a APIs externas. O Codespaces tem acesso à internet, mas em ambiente local talvez precise de conexão ativa.

---

## Exercícios

| Ex | Tema | Conceito principal |
|----|------|-------------------|
| [ex01](exercicios/ex01/) | map, filter, find — BomPreço | `.map()`, `.filter()`, `.find()` |
| [ex02](exercicios/ex02/) | reduce e forEach — Padaria Pão Quente | `.reduce()`, `.forEach()` |
| [ex03](exercicios/ex03/) | Spread e destructuring — Pires & Assoc. | `...`, `const [a] = arr`, `const {p} = obj` |
| [ex04](exercicios/ex04/) | fetch básico — InfoAracruz | `fetch().then().catch()` |
| [ex05](exercicios/ex05/) | async/await — AracruzNews | `async`, `await` |
| [ex06](exercicios/ex06/) | try/catch — Prefeitura | `try { } catch (e) { }` |
| [ex07](exercicios/ex07/) | sort e avançados — Costa do Sol | `.sort()`, `.some()`, `.every()`, `.includes()` |
| [ex08](exercicios/ex08/) | Promise.all — Portal Turístico | `Promise.all([])` |
| [ex09](exercicios/ex09/) | Filtro em tempo real — Cerâmica São Marcos | `.filter()` + `addEventListener("input")` |
| [ex10](exercicios/ex10/) | Mini-app fetch — Observatório Ambiental | integração completa |

---

## Projeto BPL

[PROJETO-M5.md](projeto/PROJETO-M5.md) — **VivaAracruz** — Portal de eventos com Fetch API.

---

## Critério de aprovação

≥ 70% nas verificações automáticas (`python tests/test_m5.py`)

---

## Recursos

- [MDN — Array.map()](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [MDN — fetch()](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN — async/await](https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Asynchronous/Promises)
- [javascript.info — Arrays](https://javascript.info/array-methods)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) — API de teste gratuita

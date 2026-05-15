# Projeto BPL — M5: VivaAracruz

**Cliente:** VivaAracruz — Portal de Eventos e Cultura  
**Contato:** Isabela Martins — Diretora de Comunicação  
**Localização:** Aracruz-ES, Centro Cultural Municipal

---

## Briefing do cliente

> "Oi! Sou a Isabela, da equipe do VivaAracruz. A gente organiza eventos culturais, shows, feiras e festivais aqui na cidade. O problema é que hoje temos as informações espalhadas e o público não sabe o que está acontecendo. Preciso de um portal de eventos que busque as informações de uma API e mostre tudo organizado na tela.
>
> O usuário precisa conseguir buscar por nome do evento ou por categoria. Enquanto os dados carregam, quero ver um estado de 'Carregando...'. Se a API falhar, precisa aparecer uma mensagem de erro — nada de tela branca ou console aberto. Os eventos devem aparecer em cards bonitos, com nome, data e categoria.
>
> Ah, quero também uma seção de destaques, mostrando os próximos 3 eventos. Use a API que eu te mando — se não tiver uma real, pode usar a JSONPlaceholder como simulação."

---

## Requisitos funcionais

- [ ] **Busca de eventos** via `fetch()` com `async/await`
- [ ] **Estado de carregando** exibido enquanto a requisição está ativa
- [ ] **Mensagem de erro** amigável se a API falhar (com `try/catch`)
- [ ] **Eventos em cards** exibidos no DOM com template literal
- [ ] **Filtro por busca** em tempo real (nome ou categoria) com `Array.filter()`
- [ ] **Seção de destaques** com os 3 primeiros eventos (`Array.slice()` ou similar)
- [ ] **CSS externo** (`estilo.css`)

---

## Restrições técnicas

- Apenas JavaScript puro (ES6+)
- Somente conceitos do M5: `fetch`, `async/await`, `try/catch`, métodos de array, spread
- Arquivos na raiz: `index.html`, `main.js`, `estilo.css`
- Sem `var` — use `const` e `let`
- Sem `alert()` para exibir dados

---

## API para usar

```javascript
// Endpoint simulado (JSONPlaceholder como base)
const URL_EVENTOS = "https://jsonplaceholder.typicode.com/posts?_limit=12";

// No main.js, mapeie os dados para o formato de evento:
// const eventos = dados.map(d => ({
//   id: d.id,
//   titulo: d.title,
//   categoria: ["Música", "Teatro", "Feira", "Esporte"][d.id % 4],
//   data: `${10 + d.id}/06/2026`,
//   descricao: d.body.slice(0, 60) + "...",
// }));
```

---

## Estrutura de arquivos esperada

```
(raiz do repositório)
├── index.html
├── main.js
└── estilo.css
```

---

## Entregas por aula

**Aula 1** — `feat: estrutura HTML e CSS do portal`
- HTML com seção de destaques, busca e grid de eventos
- CSS responsivo com variáveis CSS

**Aula 2** — `feat: busca de eventos com fetch e async/await`
- Função `buscarEventos()` async com try/catch
- Estado "Carregando..." e mensagem de erro

**Aula 3** — `feat: renderizacao dos eventos em cards`
- `map()` para gerar o HTML dos cards
- Seção de destaques com `slice(0, 3)`

**Aula 4** — `feat: filtro em tempo real e polimento`
- `filter()` + `toLowerCase()` no input de busca
- Responsividade e ajustes finais

---

## Rubrica de avaliação

| Critério | Pontos |
|----------|--------|
| HTML semântico com `lang=pt-BR` e `meta viewport` | 5 |
| CSS externo com variáveis CSS `:root` | 5 |
| `fetch()` com `async/await` | 10 |
| `try/catch` com mensagem de erro no DOM | 10 |
| Estado "Carregando..." visível durante fetch | 10 |
| Eventos renderizados no DOM com template literal | 15 |
| `map()` ou `filter()` aplicado nos dados | 10 |
| Busca/filtro funcional em tempo real | 15 |
| Sem `alert()` para exibição de dados | 5 |
| `const`/`let`, arrow functions, template literals | 10 |
| Responsividade (mobile funciona) | 5 |
| **Total** | **100** |

# Cards de Estudo

Pequena aplicação que permite criar "Cards de Estudo" dinamicamente. Ao carregar, a página busca um conselho motivacional da API `https://api.adviceslip.com/advice`.

Como usar

- Abra `index.html` em um navegador moderno.
- Preencha o campo `Tópico` e `Descrição` e clique em "Adicionar Card".

Arquivos

- `index.html` — estrutura da página.
- `styles.css` — reset CSS, import de fonte e estilos (box model e flexbox).
- `script.js` — lógica: fetch do conselho, manipulação do DOM e criação dos cards.

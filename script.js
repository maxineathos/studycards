// Seleção de elementos do DOM
const form = document.querySelector('#card-form');
const topicInput = document.querySelector('#topic');
const descInput = document.querySelector('#description');
const cardsContainer = document.querySelector('#cards-container');
const adviceEl = document.querySelector('#advice');

// Função para criar e inserir card
function createCard(topic, description) {
  const card = document.createElement('article');
  card.className = 'card';

  const title = document.createElement('h3');
  title.textContent = topic;

  const para = document.createElement('p');
  para.textContent = description;

  const ts = document.createElement('small');
  ts.textContent = new Date().toLocaleString();

  card.appendChild(title);
  card.appendChild(para);
  card.appendChild(ts);

  cardsContainer.prepend(card);
}

// Evento de submissão do formulário
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const topic = topicInput.value.trim();
  const description = descInput.value.trim();

  if (!topic || !description) return;

  createCard(topic, description);

  form.reset();
  topicInput.focus();
});

// Fetch: obter conselho aleatório ao carregar
async function loadAdvice() {
  try {
    // API retorna JSON com { slip: { id, advice } }
    const res = await fetch('https://api.adviceslip.com/advice', { cache: 'no-store' });
    const data = await res.json();
    if (data && data.slip && data.slip.advice) {
      adviceEl.textContent = `"${data.slip.advice}"`;
    } else {
      adviceEl.textContent = 'Não foi possível obter um conselho.';
    }
  } catch (err) {
    adviceEl.textContent = 'Erro ao buscar conselho.';
    console.error(err);
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  loadAdvice();
});

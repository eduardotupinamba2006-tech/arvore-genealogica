const TREE = [
  {
    generation: 'Avós',
    people: [
      { emoji: '👴', name: 'José Silva', role: 'Avô paterno', info: 'Nascido em 1945, agricultor aposentado.' },
      { emoji: '👵', name: 'Maria Silva', role: 'Avó paterna', info: 'Nascida em 1948, professora aposentada.' },
      { emoji: '👴', name: 'Antônio Souza', role: 'Avô materno', info: 'Nascido em 1943, ex-comerciante.' },
      { emoji: '👵', name: 'Rosa Souza', role: 'Avó materna', info: 'Nascida em 1946, costureira.' },
    ],
  },
  {
    generation: 'Pais',
    people: [
      { emoji: '👨', name: 'Carlos Silva', role: 'Pai', info: 'Engenheiro civil, casado com Beatriz.' },
      { emoji: '👩', name: 'Beatriz Silva', role: 'Mãe', info: 'Médica, casada com Carlos.' },
    ],
  },
  {
    generation: 'Filhos',
    people: [
      { emoji: '🧑', name: 'Você', role: 'Você', info: 'A pessoa que está explorando esta árvore genealógica!' },
      { emoji: '👧', name: 'Fernanda Silva', role: 'Irmã', info: 'Estudante de design gráfico.' },
    ],
  },
];

const treeEl = document.getElementById('tree');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('close-btn');
const modalAvatar = document.getElementById('modal-avatar');
const modalName = document.getElementById('modal-name');
const modalRole = document.getElementById('modal-role');
const modalInfo = document.getElementById('modal-info');

function render() {
  treeEl.innerHTML = TREE.map((gen, gi) => `
    ${gi > 0 ? '<div class="connector"></div>' : ''}
    <div class="generation" data-gen="${gi}">
      ${gen.people.map((p, pi) => `
        <div class="person" data-gen="${gi}" data-index="${pi}">
          <div class="avatar-small">${p.emoji}</div>
          <div class="name">${p.name}</div>
        </div>
      `).join('')}
    </div>
  `).join('');

  treeEl.querySelectorAll('.person').forEach(el => {
    el.addEventListener('click', () => {
      const person = TREE[el.dataset.gen].people[el.dataset.index];
      openModal(person);
    });
  });
}

function openModal(person) {
  modalAvatar.textContent = person.emoji;
  modalName.textContent = person.name;
  modalRole.textContent = person.role;
  modalInfo.textContent = person.info;
  overlay.classList.remove('hidden');
}

closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) overlay.classList.add('hidden');
});

render();

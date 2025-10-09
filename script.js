/*****************************************
 * Dados das tecnologias — conteudo extenso
 * Você pode editar/estender facilmente.
 *****************************************/
const TECHS = [
  // Front-end
  {
    id: 'html',
    name: 'HTML',
    icon: 'fa-brackets-curly',
    category: 'frontend',
    color: '#38bdf8',
    duracao: '2 meses',
    objetivo: 'Estruturação de páginas web e semântica',
    desc: 'HTML é a linguagem de marcação usada para estruturar conteúdo na web. Aprenda tags semânticas, formulários e acessibilidade (a11y).',
    vantagens: '🔹 Fácil de começar\n🔹 Essencial para web\n🔹 Compatível com todos navegadores',
    desvantagens: '🔸 Apenas estrutura — precisa CSS e JS para comportamento/estética',
    projects: ['Landing responsiva', 'Form com validação', 'Página de documentação']
  },
  {
    id: 'css',
    name: 'CSS',
    icon: 'fa-paint-brush',
    category: 'frontend',
    color: '#f472b6',
    duracao: '2 meses',
    objetivo: 'Estilizar páginas modernas — Flexbox, Grid, animações',
    desc: 'CSS define layout, responsividade e animações. Focar em CSS moderno (custom properties), design responsivo e performance.',
    vantagens: '🔹 Controle visual total\n🔹 Boas práticas permitem manutenção',
    desvantagens: '🔸 Complexidade em projetos grandes sem arquitetura (BEM, OOCSS)',
    projects: ['Clone de site responsivo', 'Mini biblioteca de componentes', 'UI responsiva com Grid']
  },
  {
    id: 'js',
    name: 'JavaScript',
    icon: 'fa-js',
    category: 'frontend',
    color: '#facc15',
    duracao: '3 meses',
    objetivo: 'Interatividade, DOM, lógica e ES6+',
    desc: 'JavaScript é a linguagem para interatividade. Foque em DOM, fetch/API, async/await, módulos e testes básicos.',
    vantagens: '🔹 Muito usado (front+back)\n🔹 Ecossistema enorme (npm)',
    desvantagens: '🔸 Código pode ficar complexo sem padrões',
    projects: ['To-do com persistência', 'Jogo simples', 'Consumo de API pública']
  },
  {
    id: 'react',
    name: 'React',
    icon: 'fa-react',
    category: 'frontend',
    color: '#60a5fa',
    duracao: '4 meses',
    objetivo: 'Componentização, hooks e SPAs',
    desc: 'React é uma biblioteca para construir interfaces. Estude hooks, roteamento, estados globais e boas práticas de componentização.',
    vantagens: '🔹 Componentização forte\n🔹 Comunidade e vagas',
    desvantagens: '🔸 Ecosistema vasto — precisa escolher bibliotecas',
    projects: ['Clone Netflix', 'Dashboard com gráficos', 'App com rotas e auth'],
    rs: 'https://www.rocketseat.com.br/formacao/react'
  },

  // Back-end
  {
    id: 'node',
    name: 'Node.js',
    icon: 'fa-node',
    category: 'backend',
    color: '#16a34a',
    duracao: '3 meses',
    objetivo: 'APIs, bancos e autenticação',
    desc: 'Node.js permite executar JS no servidor. Foque em Express, arquitetura de APIs e integração com DB (SQL/NoSQL).',
    vantagens: '🔹 Mesma linguagem no front e back\n🔹 Alto ecossistema (npm)',
    desvantagens: '🔸 Não ideal para CPU-bound',
    projects: ['API REST com autenticação', 'Microserviço simples'],
    rs: 'https://www.rocketseat.com.br/formacao/node'
  },
  {
    id: 'python',
    name: 'Python',
    icon: 'fa-python',
    category: 'backend',
    color: '#34d399',
    duracao: '3 meses',
    objetivo: 'Scripts, APIs e ML introdutório',
    desc: 'Python é versátil: scripts, APIs, ciência de dados e ML. Ótimo para backend e prototipagem rápida.',
    vantagens: '🔹 Sintaxe clara\n🔹 Muitas bibliotecas',
    desvantagens: '🔸 Em alguns casos, desempenho inferior a linguagens compiladas',
    projects: ['API Flask/FastAPI', 'Scripts de automação']
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: 'fa-server',
    category: 'backend',
    color: '#f97316',
    duracao: '2 meses',
    objetivo: 'Entrega contínua, containers e infra',
    desc: 'DevOps cobre pipelines CI/CD, Docker, e boas práticas de deploy e observabilidade.',
    vantagens: '🔹 Produção confiável\n🔹 Alta demanda no mercado',
    desvantagens: '🔸 Curva inicial de ferramentas',
    projects: ['Pipeline CI simples', 'Containerizar app com Docker'],
    rs: 'https://www.rocketseat.com.br/assinatura'
  },

  // Fullstack / Mobile / IA
  {
    id: 'fullstack',
    name: 'Full-Stack (Formação)',
    icon: 'fa-laptop-code',
    category: 'fullstack',
    color: '#7c3aed',
    duracao: 'variável',
    objetivo: 'Juntar front e back — projetos completos',
    desc: 'Formação Full-Stack da Rocketseat guia do zero ao prático, com atividades, projetos e módulos de fundamentos e deploy.',
    vantagens: '🔹 Currículo completo para vaga fullstack\n🔹 Projetos práticos',
    desvantagens: '🔸 Exige disciplina para completar trilha',
    projects: ['LP de produto', 'SaaS simples'],
    rs: 'https://www.rocketseat.com.br/formacao/fullstack'
  },
  {
    id: 'reactnative',
    name: 'React Native',
    icon: 'fa-mobile-screen-button',
    category: 'fullstack',
    color: '#fb7185',
    duracao: '3 meses',
    objetivo: 'Apps mobile cross-platform',
    desc: 'React Native permite criar apps para iOS e Android com grande reaproveitamento de código.',
    vantagens: '🔹 Cross-platform\n🔹 Reuso de lógica JS',
    desvantagens: '🔸 Nem sempre performance nativa plena',
    projects: ['App de tarefas', 'App com APIs'],
    rs: 'https://www.rocketseat.com.br/assinatura'
  },
  {
    id: 'ia',
    name: 'IA / Machine Learning',
    icon: 'fa-robot',
    category: 'fullstack',
    color: '#fbbf24',
    duracao: '4 meses',
    objetivo: 'Modelos, pipelines e APIs IA',
    desc: 'Cobertura prática de IA: chatbots, RAG, modelos e integração de ML em aplicações.',
    vantagens: '🔹 Alta aplicabilidade no mercado moderno',
    desvantagens: '🔸 Requer dados e compute para avançar',
    projects: ['Bot com LLM', 'Sistema de recomendação'],
    rs: 'https://www.rocketseat.com.br/assinatura'
  }
];

/*****************************************
 * Inicialização da UI
 *****************************************/
const techContainer = document.getElementById('techContainer');
const tabs = document.querySelectorAll('.tab');
const filters = document.querySelectorAll('.filter');
const miniProgBar = document.getElementById('miniProgBar');
const percentText = document.getElementById('percentText');
const doneText = document.getElementById('doneText');
const totalText = document.getElementById('totalText');

// Storage: array de ids concluídos
let completed = JSON.parse(localStorage.getItem('rs_completed')) || [];

// Render tech cards
function renderTechs(filterTab = 'frontend', filterButton = 'all') {
  techContainer.innerHTML = '';
  const list = TECHS.filter(t => {
    if (filterButton && filterButton !== 'all') return t.category === filterButton;
    if (filterTab === 'iniciante') return ['html','css','js'].includes(t.id);
    return t.category === filterTab;
  });

  list.forEach(t => {
    const el = document.createElement('div');
    el.className = 'tech';
    if (completed.includes(t.id)) el.classList.add('completed');
    el.dataset.id = t.id;
    el.dataset.rs = t.rs || '';
    el.innerHTML = `
      <div class="icon" style="background:linear-gradient(135deg,#061423, rgba(255,255,255,0.02)); color:${t.color}">
        <i class="fa-brands ${t.icon === 'fa-js' ? 'fa-js' : ''} ${t.icon === 'fa-react' ? 'fa-react' : ''} ${t.icon === 'fa-node' ? 'fa-node' : ''} ${t.icon === 'fa-python' ? 'fa-python' : ''} ${t.icon === 'fa-robot' ? 'fa-robot' : ''} ${t.icon === 'fa-server' ? 'fa-server' : ''} ${t.icon === 'fa-mobile-screen-button' ? 'fa-mobile-screen-button' : ''} ${t.icon === 'fa-brackets-curly' ? 'fa-brackets-curly' : ''} ${t.icon === 'fa-paint-brush' ? 'fa-paint-brush' : ''} ${t.icon === 'fa-laptop-code' ? 'fa-laptop-code' : ''} fa-2x"></i>
      </div>
      <div class="info">
        <strong>${t.name}</strong>
        <small>${t.objetivo} • ${t.duracao}</small>
      </div>
      <div class="badge">${t.category}</div>
      <div class="dot" title="Marcar concluído"></div>
    `;
    techContainer.appendChild(el);
  });

  totalText.textContent = list.length;
  updateProgress();
}

// Initial render (default tab frontend)
renderTechs('frontend','all');

// Tab click
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    const activeFilter = document.querySelector('.filter.active').dataset.filter;
    renderTechs(tab, activeFilter);
  });
});

// Filter buttons
filters.forEach(f => {
  f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const filter = f.dataset.filter;
    const activeTab = document.querySelector('.tab.active').dataset.tab;
    if (activeTab === 'iniciante') renderTechs('iniciante', filter);
    else renderTechs(activeTab, filter);
  });
});

/* ---------- Modal logic ---------- */
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalDesc = document.getElementById('modalDesc');
const modalVant = document.getElementById('modalVant');
const modalDesv = document.getElementById('modalDesv');
const modalMarket = document.getElementById('modalMarket');
const modalProjects = document.getElementById('modalProjects');
const modalMeta = document.getElementById('modalMeta');
const modalIcon = document.getElementById('modalIcon');
const modalClose = document.getElementById('modalClose');
const rsLink = document.getElementById('rsLink');
const markDoneBtn = document.getElementById('markDoneBtn');

// Open modal when click on tech or icon/name
techContainer.addEventListener('click', (e) => {
  const card = e.target.closest('.tech');
  if (!card) return;
  const id = card.dataset.id;
  // If clicked small dot, toggle completion quickly
  if (e.target.classList.contains('dot')) {
    toggleComplete(id);
    return;
  }
  openModalFor(id);
});

function openModalFor(id) {
  const t = TECHS.find(x => x.id === id);
  if (!t) return;
  modalTitle.textContent = t.name;
  modalDesc.textContent = t.desc;
  modalVant.textContent = t.vantagens || '';
  modalDesv.textContent = t.desvantagens || '';
  modalMarket.textContent = t.market || '';
  modalProjects.innerHTML = '';
  (t.projects || []).forEach(p => {
    const li = document.createElement('li'); li.textContent = p; modalProjects.appendChild(li);
  });
  modalMeta.textContent = `${t.duracao} • ${t.objetivo}`;
  modalIcon.innerHTML = `<i class="fa-solid ${t.icon}" style="color:#012340"></i>`;
  rsLink.href = t.rs || 'https://www.rocketseat.com.br/assinatura';
  markDoneBtn.dataset.id = t.id;

  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
}

// Mark done from modal
markDoneBtn.addEventListener('click', () => {
  const id = markDoneBtn.dataset.id;
  toggleComplete(id);
  closeModal();
  const el = document.querySelector(`.tech[data-id="${id}"]`);
  if (el) el.animate([{transform:'scale(1)'},{transform:'scale(1.02)'},{transform:'scale(1)'}],{duration:360});
});

// Toggle completion
function toggleComplete(id) {
  const idx = completed.indexOf(id);
  if (idx === -1) {
    completed.push(id);
  } else {
    completed.splice(idx,1);
  }
  localStorage.setItem('rs_completed', JSON.stringify(completed));
  const el = document.querySelector(`.tech[data-id="${id}"]`);
  if (el) el.classList.toggle('completed');
  updateProgress();
}

// Progress update
function updateProgress(){
  const visible = Array.from(document.querySelectorAll('.tech')).length;
  const visibleIds = Array.from(document.querySelectorAll('.tech')).map(n=>n.dataset.id);
  const doneVisible = visibleIds.filter(id=>completed.includes(id)).length;
  const perc = Math.round((doneVisible / Math.max(visible,1))*100);
  miniProgBar.style.width = perc + '%';
  percentText.textContent = perc + '%';
  doneText.textContent = doneVisible;
  totalText.textContent = visible;
}

// Render beginner list
const beginnerListEl = document.getElementById('beginnerList');
const BEGINNER = [
  {name:'HTML (Tags, Semântica)', note:'Estrutura básica de páginas'},
  {name:'CSS (Flexbox, Grid)', note:'Layout e responsividade'},
  {name:'JavaScript (DOM, Fetch)', note:'Interatividade e lógica'},
  {name:'Git & GitHub', note:'Versionamento e portfólio'},
  {name:'HTTP & APIs', note:'Como comunicar front/back'},
  {name:'Projetos (3x)', note:'Construir 3 projetos simples'}
];
BEGINNER.forEach(b => {
  const d = document.createElement('div'); d.className='beginner-item';
  d.innerHTML = `<strong>${b.name}</strong><div style="color:var(--muted);font-size:0.86rem">${b.note}</div>`;
  beginnerListEl.appendChild(d);
});

// Inicial render de todas techs para contagem total
document.addEventListener('DOMContentLoaded', () => {
  const activeTab = document.querySelector('.tab.active').dataset.tab;
  const activeFilter = document.querySelector('.filter.active').dataset.filter;
  renderTechs(activeTab, activeFilter);
  document.querySelectorAll('.tech').forEach((el,i)=> {
    el.style.opacity = 0;
    el.style.transform = 'translateY(10px)';
    setTimeout(()=> { el.style.transition = 'all 420ms cubic-bezier(.2,.9,.21,1)'; el.style.opacity = 1; el.style.transform='translateY(0)'; }, i*70);
  });
});

/**********************
 * Extra: atalhos e UX
 **********************/
// Quick keyboard: pressing 1/2/3 selects tabs
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === '1') document.querySelector('.tab[data-tab="frontend"]').click();
  if (e.key === '2') document.querySelector('.tab[data-tab="backend"]').click();
  if (e.key === '3') document.querySelector('.tab[data-tab="fullstack"]').click();
  if (e.key === '0') document.querySelector('.tab[data-tab="iniciante"]').click();
});

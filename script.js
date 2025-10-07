// ===== Seletores =====
const fases = document.querySelectorAll('.fase');
const popupInfo = document.getElementById('popup-info');
const closePopupInfo = document.getElementById('close-popup-info');
const progressBar = document.getElementById('progress-bar');
const progressMiniBar = document.getElementById('progress-mini-bar');
const progressPercent = document.getElementById('progress-percent');
const completedCountSpan = document.getElementById('completed-count');
const totalCount = fases.length;

// Pop-up info elements
const infoTitle = document.getElementById('info-title');
const infoDesc = document.getElementById('info-description');
const infoVant = document.getElementById('info-vantagens');
const infoDesvant = document.getElementById('info-desvantagens');
const infoMercado = document.getElementById('info-mercado');

let completed = JSON.parse(localStorage.getItem('completedFases')) || [];

// ===== Funções =====
function updateProgress() {
  fases.forEach(fase => {
    const name = fase.dataset.fase;
    const bolinha = fase.querySelector('.bolinha');
    if (completed.includes(name)) {
      bolinha.classList.add('completed');
      bolinha.style.color = fase.dataset.color || '#fff';
      fase.querySelector('i')?.classList.add('pulse');
    } else {
      bolinha.classList.remove('completed');
      fase.querySelector('i')?.classList.remove('pulse');
    }
  });
  const perc = Math.round((completed.length / totalCount) * 100);
  progressPercent.textContent = perc + '%';
  if (progressMiniBar) progressMiniBar.style.width = perc + '%';
  if (progressBar) progressBar.style.height = perc + '%';
  completedCountSpan.textContent = completed.length;
}

function revealScroll() {
  const trigger = window.innerHeight * 0.85;
  fases.forEach(fase => {
    const top = fase.getBoundingClientRect().top;
    if (top < trigger) fase.classList.add('show');
  });
}

// Recebe um texto grande (data-info) e faz parse automático para os campos do popup.
// Formato esperado (linhas): descrição \n ✅ Vantagens: ... \n ❌ Desvantagens: ... \n 💼 Mercado: ...
function fillInfoFromData(infoText, title) {
  infoTitle.textContent = title || '';
  infoDesc.textContent = '';
  infoVant.textContent = '';
  infoDesvant.textContent = '';
  infoMercado.textContent = '';

  if (!infoText) {
    infoDesc.textContent = 'Informações detalhadas não disponíveis.';
    return;
  }

  // Quebra em linhas (preserva parágrafos)
  const lines = infoText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);

  // A primeira linha inteira vira descrição (pode ser um parágrafo longo)
  if (lines.length > 0) infoDesc.textContent = lines[0];

  // Procura linhas iniciando com os símbolos que usamos
  lines.forEach(line => {
    if (line.startsWith('✅')) infoVant.textContent = line.replace(/^✅\s*/, '');
    else if (line.startsWith('❌')) infoDesvant.textContent = line.replace(/^❌\s*/, '');
    else if (line.startsWith('💼')) infoMercado.textContent = line.replace(/^💼\s*/, '');
    // caso queira outros blocos, pode adicionar aqui
  });
}

// ===== Interações =====

// 1) Toggle direto na bolinha (marca/desmarca) — já funciona sem abrir pop-up
fases.forEach(fase => {
  const bolinha = fase.querySelector('.bolinha');
  if (!bolinha) return;
  bolinha.addEventListener('click', e => {
    e.stopPropagation();
    const name = fase.dataset.fase;
    if (completed.includes(name)) {
      completed = completed.filter(f => f !== name);
    } else {
      completed.push(name);
    }
    localStorage.setItem('completedFases', JSON.stringify(completed));
    updateProgress();
  });
});

// 2) Clique na tecnologia: ícone OU texto — abre pop-up informativo
fases.forEach(fase => {
  // seleciona tanto o ícone quanto o span (nome) — usamos querySelectorAll para atachar ambos
  const elements = fase.querySelectorAll('i, span');
  elements.forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();

      const title = fase.dataset.fase || '';
      const dataInfo = fase.dataset.info; // usa o data-info que você inseriu no HTML
      fillInfoFromData(dataInfo, title);

      // garante que o pop-up apareça por cima
      popupInfo.classList.add('show');
    });
  });
});

// 3) Clique na .fase-section (ex: "-- BACK-END --") abre pop-up com data-info dessa seção
const sections = document.querySelectorAll('.fase-section');
sections.forEach(sec => {
  sec.addEventListener('click', e => {
    e.stopPropagation();
    const title = sec.textContent.trim();
    const dataInfo = sec.dataset.info || sec.getAttribute('data-info'); // caso tenha
    if (dataInfo) {
      fillInfoFromData(dataInfo, title);
    } else {
      // fallback simples se não tiver data-info na section
      fillInfoFromData(`${title} é a seção que agrupa tecnologias relacionadas. \n ✅ Vantagens: organiza seu estudo. \n ❌ Desvantagens: é conceitual.\n 💼 Mercado: depende das tecnologias listadas.`, title);
    }
    popupInfo.classList.add('show');
  });
});

// 4) Fechar pop-up (X, ESC, clique no overlay)
closePopupInfo.addEventListener('click', () => popupInfo.classList.remove('show'));
popupInfo.addEventListener('click', e => {
  if (e.target === popupInfo) popupInfo.classList.remove('show');
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') popupInfo.classList.remove('show');
});

// 5) Filtro de categorias (mantém do seu código anterior)
const filtros = document.querySelectorAll('.filtro-categorias button');
filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtro = btn.dataset.filtro;
    fases.forEach(fase => {
      if (filtro === 'all' || fase.dataset.categoria === filtro) {
        fase.style.display = 'flex';
        if (fase.nextElementSibling && fase.nextElementSibling.classList.contains('line')) fase.nextElementSibling.style.display = 'block';
      } else {
        fase.style.display = 'none';
        if (fase.nextElementSibling && fase.nextElementSibling.classList.contains('line')) fase.nextElementSibling.style.display = 'none';
      }
    });
  });
});

// ===== Inicialização =====
updateProgress();
revealScroll();
window.addEventListener('scroll', revealScroll);









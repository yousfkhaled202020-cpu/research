const tabButtons = document.querySelectorAll('.tab-btn[data-target]');
const tabPanels = document.querySelectorAll('.tab-panel');
const memberCards = document.querySelectorAll('.member-card[data-target]');

function activateTab(targetId) {
  if (!targetId) return;

  tabButtons.forEach((btn) => {
    const isMatch = btn.dataset.target === targetId;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  tabPanels.forEach((panel) => {
    const isMatch = panel.id === targetId;
    panel.hidden = !isMatch;
    panel.classList.toggle('active', isMatch);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.target);
  });
});

memberCards.forEach((card) => {
  card.addEventListener('click', () => {
    const targetId = card.dataset.target;
    activateTab(targetId);

    const axesSection = document.getElementById('axes');
    if (axesSection) {
      axesSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const toggleAllBtn = document.getElementById('toggle-all-axes');
let showingAll = false;

if (toggleAllBtn) {
  toggleAllBtn.addEventListener('click', () => {
    showingAll = !showingAll;

    if (showingAll) {
      tabPanels.forEach((panel) => {
        panel.hidden = false;
        panel.classList.add('active');
      });
      toggleAllBtn.textContent = 'العودة لوضع التابات';
      toggleAllBtn.classList.add('active');
    } else {
      const activeTab = document.querySelector('.tab-btn[data-target].active');
      const activeId = activeTab ? activeTab.dataset.target : 'moore-panel';

      tabPanels.forEach((panel) => {
        const isCurrent = panel.id === activeId;
        panel.hidden = !isCurrent;
        panel.classList.toggle('active', isCurrent);
      });
      toggleAllBtn.textContent = 'عرض كل المحاور معًا';
      toggleAllBtn.classList.remove('active');
    }
  });
}
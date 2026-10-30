/* GLOBAL APP JS - Theme, Live Workbench & Copy Actions */
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('eh_theme', next);
  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');
  if (icon) icon.textContent = next === 'light' ? '🌙' : '☀️';
  if (text) text.textContent = next === 'light' ? 'Dark Mode' : 'Light Mode';
}

(function initTheme() {
  const saved = localStorage.getItem('eh_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

function copyPrompt(btnId, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  navigator.clipboard.writeText(target.innerText).then(() => {
    const btn = document.getElementById(btnId);
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = '✓ Copied to Clipboard!';
      setTimeout(() => { btn.textContent = orig; }, 2200);
    }
  });
}

function updateWorkbench() {
  const topicEl = document.getElementById('wbTopic');
  const levelEl = document.getElementById('wbLevel');
  const focusEl = document.getElementById('wbFocus');
  const templateEl = document.getElementById('rawPromptData');
  const displayEl = document.getElementById('wbPromptDisplay');
  if (!templateEl || !displayEl) return;

  const topic = topicEl && topicEl.value.trim() ? topicEl.value : '[TOPIC]';
  const level = levelEl && levelEl.value.trim() ? levelEl.value : '[LEVEL]';
  const focus = focusEl && focusEl.value.trim() ? focusEl.value : '[FOCUS]';

  let raw = templateEl.value;
  raw = raw.replace(/\[TOPIC\]/g, `<span class="var-token">${topic}</span>`)
           .replace(/\[LEVEL\]/g, `<span class="var-token">${level}</span>`)
           .replace(/\[FOCUS\]/g, `<span class="var-token">${focus}</span>`);
  displayEl.innerHTML = raw;
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('eh_theme') || 'light';
  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');
  if (icon) icon.textContent = saved === 'light' ? '🌙' : '☀️';
  if (text) text.textContent = saved === 'light' ? 'Dark Mode' : 'Light Mode';
  updateWorkbench();
});

/* GLOBAL INJECTION & GA4 CUSTOM EVENT TRACKING SCRIPT */
document.addEventListener('DOMContentLoaded', () => {
  // --- PART 1: FUTURE GLOBAL INJECTION SLOTS (Ads, Banners, Community Widgets) ---
  const topSlot = document.getElementById('global-top-slot');
  if (topSlot) {
    // Paste future announcement banner or header leaderboard ad here
  }
  const midSlot = document.getElementById('global-mid-slot');
  if (midSlot) {
    // Paste future in-content Google AdSense unit here
  }
  const bottomSlot = document.getElementById('global-bottom-slot');
  if (bottomSlot) {
    // Paste future Telegram/Discord CTA or footer widget here
  }

  // --- PART 2: GOOGLE ANALYTICS 4 (GA4) CUSTOM EVENT LISTENERS ---
  const sendGA = (eventName, params) => {
    if (typeof gtag === 'function') gtag('event', eventName, params);
  };

  // 1. Track 'Copy Prompt', 'Launch AI Tool', and 'Category Pill' Clicks
  document.body.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.btn-copy-lg, .btn-copy-sm');
    if (copyBtn) {
      sendGA('copy_prompt', {
        'prompt_name': document.title,
        'button_type': copyBtn.classList.contains('btn-copy-lg') ? 'workbench_main' : 'quick_copy'
      });
    }

    const launchBtn = e.target.closest('.btn-launch-ai');
    if (launchBtn) {
      sendGA('launch_external_ai', {
        'ai_platform': launchBtn.getAttribute('data-ai') || launchBtn.innerText.trim(),
        'source_page': document.title
      });
    }

    const catPill = e.target.closest('.pill');
    if (catPill && catPill.tagName === 'A') {
      sendGA('click_category_pill', { 'category_name': catPill.innerText.trim() });
    }
  });

  // 2. Track Homepage Search Queries
  const searchInput = document.getElementById('homeSearch');
  if (searchInput) {
    searchInput.addEventListener('change', (e) => {
      sendGA('search_query', { 'search_term': e.target.value });
    });
  }

  // 3. Track 3-Step Workbench Customizer Inputs
  ['wbTopic', 'wbLevel', 'wbFocus'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('change', (e) => {
        sendGA('use_customizer', { 'field_name': id, 'input_value': e.target.value });
      });
    }
  });

  // 4. Track Light/Dark Mode Toggle
  const themeBtn = document.querySelector('.theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      sendGA('toggle_theme', { 'theme_selected': nextTheme });
    });
  }
});

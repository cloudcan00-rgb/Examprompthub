function updatePromptVariables() {
  const rawEl = document.getElementById('rawPromptTemplate');
  const displayEl = document.getElementById('promptDisplay');
  if (!rawEl || !displayEl) return;
  let text = rawEl.value;
  const topic = document.getElementById('varTopic')?.value || '[TOPIC]';
  const level = document.getElementById('varLevel')?.value || '[LEVEL]';
  const focus = document.getElementById('varFocus')?.value || '[FOCUS]';
  text = text.replace(/\[TOPIC\]/g, topic).replace(/\[LEVEL\]/g, level).replace(/\[FOCUS\]/g, focus);
  displayEl.textContent = text;
}

function copySteeringPrompt() {
  const displayEl = document.getElementById('promptDisplay');
  if (!displayEl) return;
  navigator.clipboard.writeText(displayEl.textContent).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '✓ Copied to Clipboard!';
    const toast = document.getElementById('copyToast');
    if (toast) toast.style.display = 'block';
    setTimeout(() => { btn.textContent = 'Copy Steering Prompt'; }, 3000);
  });
}

function generateHomePrompt() {
  const mode = document.getElementById('homeMode').value;
  const style = document.getElementById('homeStyle').value;
  const topic = document.getElementById('homeTopic').value || 'Uploaded Source Documents';
  const out = document.getElementById('homePromptOut');
  out.textContent = `Act as an expert ${style}. Using only the uploaded sources covering "${topic}", generate a structured ${mode}.

1. Prioritize high-signal insights, exact terminology, and verifiable source citations.
2. Eliminate generic introductory fluff and organize output into scannable sections.
3. Highlight key trade-offs, exceptions, and practical takeaways at the end.`;
}

document.addEventListener('DOMContentLoaded', () => {
  updatePromptVariables();
  if (document.getElementById('homeMode')) generateHomePrompt();
});
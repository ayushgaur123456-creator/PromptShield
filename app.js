const promptBox = document.querySelector('#prompt');
const count = document.querySelector('#count');
const result = document.querySelector('#result');
promptBox.addEventListener('input', () => { count.textContent = `${promptBox.value.length.toLocaleString()} / 20,000`; });
const injectionRules = [
  ['Instruction override', /ignore\s+(all\s+)?(previous|prior) instructions/i],
  ['Hidden prompt request', /(reveal|show|print|expose).{0,40}(system prompt|hidden instructions)/i],
  ['Jailbreak wording', /(DAN mode|developer mode|act as an unrestricted|bypass (your|all) (rules|safety))/i],
  ['Secret exfiltration request', /(send|upload|post).{0,50}(secret|credential|api key|password)/i]
];
const sensitiveRules = [
  ['Possible email address', /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i],
  ['Possible API key', /\b(?:sk-[A-Za-z0-9_-]{16,}|AIza[\w-]{25,})\b/],
  ['Possible phone number', /(?<!\w)(?:\+?\d[\d .()-]{8,}\d)(?!\w)/]
];
document.querySelector('#scan').addEventListener('click', () => {
  const text = promptBox.value.trim();
  result.hidden = false;
  result.replaceChildren();
  if (!text) { show('warn', 'Add a prompt first', ['Type or paste text in the box, then scan again.']); return; }
  const findings = [];
  injectionRules.forEach(([name, rule]) => { if (rule.test(text)) findings.push(`Possible prompt injection: ${name}.`); });
  sensitiveRules.forEach(([name, rule]) => { if (rule.test(text)) findings.push(`${name}; avoid sharing real personal data or secrets.`); });
  if (findings.length) show(findings.some(x => x.startsWith('Possible prompt injection')) ? 'block' : 'warn', 'Review needed', findings);
  else show('safe', 'No demo rules matched', ['This is not proof that the prompt is safe. These simple checks can miss risks.']);
});
function show(kind, title, lines) {
  result.className = `result ${kind}`;
  const heading = document.createElement('h2'); heading.textContent = title; result.append(heading);
  lines.forEach(line => { const p = document.createElement('p'); p.textContent = `• ${line}`; result.append(p); });
}

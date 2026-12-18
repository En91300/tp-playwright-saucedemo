// Écrit un tableau des scénarios exécutés (par parcours) dans le résumé de l'exécution GitHub Actions.
// Sert à prouver que la CI verte a vraiment exécuté des scénarios (une CI sans scénario passe aussi au vert).
const fs = require('fs');

const reportPath = 'reports/cucumber-report.json';
const lines = ['## Scénarios Cucumber exécutés', ''];

if (!fs.existsSync(reportPath)) {
  lines.push('Aucun rapport trouvé : Cucumber ne s\'est pas exécuté.');
} else {
  const features = JSON.parse(fs.readFileSync(reportPath, 'utf8') || '[]');
  let total = 0;
  let passed = 0;
  lines.push('| Parcours | Scénario | Résultat |', '| --- | --- | --- |');
  for (const feature of features) {
    const tag = (feature.tags || []).map((t) => t.name).find((n) => n.startsWith('@parcours')) || '-';
    for (const scenario of feature.elements || []) {
      if (scenario.type === 'background') continue;
      const statuses = (scenario.steps || []).map((s) => s.result && s.result.status);
      const ok = statuses.length > 0 && statuses.every((s) => s === 'passed');
      total += 1;
      if (ok) passed += 1;
      lines.push(`| ${tag} | ${scenario.name} | ${ok ? '✅ passé' : '❌ échec'} |`);
    }
  }
  lines.push('', `**${passed} / ${total} scénarios passés.**`);
}

const output = lines.join('\n') + '\n';
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, output);
}
console.log(output);

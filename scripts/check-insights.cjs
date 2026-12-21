/* Insights cross-link guard.

   Articles are markdown files in src/content/insights, added by pull request.
   relatedService and relatedWork are slugs looked up in src/site.ts with a
   .find(), so a typo or a retired slug renders nothing at the foot of the
   article and nothing fails. This makes that mistake loud.

   Run with: npm run qa  (or on its own: node scripts/check-insights.cjs) */

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const siteSrc = fs.readFileSync(path.join(root, 'src/site.ts'), 'utf8');
const dir = path.join(root, 'src/content/insights');

const servicesStart = siteSrc.indexOf('SERVICES');
const projectsStart = siteSrc.indexOf('PROJECTS');
if (servicesStart === -1 || projectsStart === -1) {
  console.error('could not locate SERVICES and PROJECTS in src/site.ts, so slugs are unchecked');
  process.exit(1);
}
const slugsIn = (t) => new Set([...t.matchAll(/slug\s*:\s*'([^']+)'/g)].map((m) => m[1]));
const services = slugsIn(siteSrc.slice(servicesStart, projectsStart));
const projects = slugsIn(siteSrc.slice(projectsStart));

const fails = [];
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
for (const file of files) {
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  const front = (text.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
  const get = (k) => {
    const m = front.match(new RegExp('^' + k + ':\\s*(.+)$', 'm'));
    return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : null;
  };
  const rs = get('relatedService');
  const rw = get('relatedWork');
  if (rs && !services.has(rs)) fails.push(`${file}: relatedService "${rs}" is not a service slug in site.ts`);
  if (rw && !projects.has(rw)) fails.push(`${file}: relatedWork "${rw}" is not a case study slug in site.ts`);
}

console.log(`insights: ${files.length} articles, cross-link slugs checked against site.ts`);
console.log(fails.length
  ? 'FAILURES (' + fails.length + '):\n' + fails.map((f) => '  ' + f).join('\n')
  : 'insights: all checks pass');
process.exit(fails.length ? 1 : 0);

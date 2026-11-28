import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const etapas = JSON.parse(readFileSync(new URL('./etapas.json', import.meta.url), 'utf8'));
const ejecutar = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8' });
const git = (...args) => {
  const r = ejecutar('git', args);
  if (r.status !== 0) throw new Error(r.stderr || r.error?.message);
  return r.stdout;
};
// Ejecutar en una carpeta nueva, sin commits anteriores.
if (ejecutar('git', ['rev-parse','--verify','HEAD']).status === 0) throw new Error('Use una carpeta sin commits previos');
if (!readFileSync('package.json','utf8')) throw new Error('Ejecute desde la raíz');
git('init');
mkdirSync('evidencias', { recursive:true });
try {
  for (const e of etapas) {
    writeFileSync('src/carrito.js', e.src);
    writeFileSync('tests/carrito.test.js', e.tests);
    const r = ejecutar(process.execPath, ['node_modules/vitest/vitest.mjs','run']);
    const log = (r.stdout || '') + (r.stderr || '');
    writeFileSync(`evidencias/${e.etapa}.txt`, log);
    console.log(e.etapa, '\n', log);
    if (r.error || !/Tests\s/.test(log) || (e.etapa.endsWith('red') ? r.status !== 1 || !/FAIL/.test(log) : r.status !== 0)) throw new Error(`Resultado inesperado: ${e.etapa}`);
    git('add','.');
    git('commit','-m',`TDD ${e.etapa}`);
    writeFileSync(`evidencias/${e.etapa}-commit.txt`, git('log','-1','--oneline'));
  }
  const r = ejecutar(process.execPath,['node_modules/vitest/vitest.mjs','run','--coverage']);
  writeFileSync('evidencias/cobertura.txt',(r.stdout||'')+(r.stderr||''));
  console.log(r.stdout,r.stderr);
  if (r.status !== 0) throw new Error('Falló cobertura');
} finally {
  writeFileSync('src/carrito.js',etapas.at(-1).src);
  writeFileSync('tests/carrito.test.js',etapas.at(-1).tests);
}

// Copia as telas do Intruso (que moram no projeto vila-sossego) para dentro do app: app/src/main/assets/www.
// Rode antes de gerar o AAB sempre que o jogo web mudar:  node android/copiar-jogo.mjs
// Para só conferir se o app está com as telas atuais (não copia nada):  node android/copiar-jogo.mjs --conferir
// O app abre essas telas de dentro do aparelho (abre na hora e o modo 1 celular funciona sem internet)
// e só usa a internet para as salas (servidor em vila-sossego.onrender.com/intruso/api).
import { cpSync, rmSync, mkdirSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const conferir = args.includes('--conferir');
const origem = args.find((a) => !a.startsWith('--')) || join(aqui, '..', '..', 'vila-sossego', 'public');
const destino = join(aqui, 'app', 'src', 'main', 'assets', 'www');
const COMUM = ['perfil.js', 'momentos.js'];   // só o que as telas do Intruso usam da pasta comum
if (!existsSync(join(origem, 'intruso', 'index.html'))) {
  console.error(`Não achei o jogo em ${origem}. Passe a pasta public do vila-sossego: node copiar-jogo.mjs <pasta>`);
  process.exit(1);
}

// lista "caminho relativo → conteúdo" de uma pasta www (a do jogo ou a do app)
function arquivos(base, ehOrigem) {
  const out = new Map();
  const andar = (dir) => {
    for (const nome of readdirSync(dir)) {
      const f = join(dir, nome);
      if (statSync(f).isDirectory()) andar(f);
      else out.set(relative(base, f).split('\\').join('/'), readFileSync(f));
    }
  };
  if (existsSync(join(base, 'intruso'))) andar(join(base, 'intruso'));
  for (const c of COMUM) { const f = join(base, 'comum', c); if (existsSync(f)) out.set('comum/' + c, readFileSync(f)); }
  if (!ehOrigem) for (const k of [...out.keys()]) if (!k.startsWith('intruso/') && !k.startsWith('comum/')) out.delete(k);
  return out;
}

if (conferir) {
  const a = arquivos(origem, true), b = arquivos(destino, false);
  const dif = [];
  for (const [k, v] of a) if (!b.has(k)) dif.push(`falta no app: ${k}`); else if (!v.equals(b.get(k))) dif.push(`diferente: ${k}`);
  for (const k of b.keys()) if (!a.has(k)) dif.push(`sobra no app: ${k}`);
  if (dif.length) {
    console.error(`O app NÃO está com as telas atuais do jogo (${dif.length}):\n  ${dif.join('\n  ')}\nRode: node android/copiar-jogo.mjs`);
    process.exit(1);
  }
  console.log(`App em dia com o jogo: ${a.size} arquivos iguais.`);
  process.exit(0);
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, 'comum'), { recursive: true });
// (a conta do Google/Firebase fica desligada sozinha dentro do app: cloud.js vê window.AndroidApp)
cpSync(join(origem, 'intruso'), join(destino, 'intruso'), { recursive: true });
for (const f of COMUM) cpSync(join(origem, 'comum', f), join(destino, 'comum', f));

const n = readdirSync(join(destino, 'intruso')).length;
console.log(`Jogo copiado: ${n} arquivos em app/src/main/assets/www/intruso (+ comum/perfil.js e momentos.js)`);

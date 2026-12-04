// Copia as telas do Intruso (que moram no projeto vila-sossego) para dentro do app: app/src/main/assets/www.
// Rode antes de gerar o AAB sempre que o jogo web mudar:  node copiar-jogo.mjs
// O app abre essas telas de dentro do aparelho (abre na hora e o modo 1 celular funciona sem internet)
// e só usa a internet para as salas (servidor em vila-sossego.onrender.com/intruso/api).
import { cpSync, rmSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const origem = process.argv[2] || join(aqui, '..', '..', 'vila-sossego', 'public');
const destino = join(aqui, 'app', 'src', 'main', 'assets', 'www');
if (!existsSync(join(origem, 'intruso', 'index.html'))) {
  console.error(`Não achei o jogo em ${origem}. Passe a pasta public do vila-sossego: node copiar-jogo.mjs <pasta>`);
  process.exit(1);
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, 'comum'), { recursive: true });
// (a conta do Google/Firebase fica desligada sozinha dentro do app: cloud.js vê window.AndroidApp)
cpSync(join(origem, 'intruso'), join(destino, 'intruso'), { recursive: true });
// só o que as telas do Intruso usam da pasta comum
for (const f of ['perfil.js', 'momentos.js']) cpSync(join(origem, 'comum', f), join(destino, 'comum', f));

const n = readdirSync(join(destino, 'intruso')).length;
console.log(`Jogo copiado: ${n} arquivos em app/src/main/assets/www/intruso (+ comum/perfil.js e momentos.js)`);

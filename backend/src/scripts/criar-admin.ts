// Cria um administrador ou troca a senha de um já existente
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { gerarHash } from '../auth/senha.js';
import { migrar } from '../db/migrate.js';
import { db } from '../db/pool.js';

let oculto = false;
const saida = new Writable({ write(c, _e, fim) { if (!oculto) process.stdout.write(c); fim(); } });
const rl = createInterface({ input: process.stdin, output: saida, terminal: Boolean(process.stdin.isTTY) });
const linhas = rl[Symbol.asyncIterator]();

async function perguntar(texto: string, esconder = false) {
  process.stdout.write(texto);
  oculto = esconder;
  const { value = '' } = await linhas.next();
  oculto = false;
  if (esconder) process.stdout.write('\n');
  return value as string;
}

const email = (await perguntar('E-mail: ')).trim().toLowerCase();
const senha = await perguntar('Senha (mínimo 12 caracteres, não aparece): ', true);
rl.close();

if (!email.includes('@') || senha.length < 12 || senha.length > 200) {
  console.error('E-mail inválido ou senha fora do tamanho (12 a 200).');
  process.exitCode = 1;
} else {
  await migrar();
  const r = await db.query(
    'INSERT INTO admins (email, senha_hash) VALUES ($1, $2) ON CONFLICT (email) DO UPDATE SET senha_hash = $2 RETURNING id',
    [email, await gerarHash(senha)],
  );
  await db.query('DELETE FROM sessoes WHERE admin_id = $1', [r.rows[0].id]);
  console.log('Administrador salvo.');
}
await db.end();

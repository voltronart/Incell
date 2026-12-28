import { readdir, readFile } from 'node:fs/promises';
import { db } from './pool.js';

const pasta = new URL('./migrations/', import.meta.url);

// Aplica, em ordem, cada arquivo .sql que ainda não rodou
export async function migrar() {
  const conexao = await db.connect();
  try {
    await conexao.query('CREATE TABLE IF NOT EXISTS migrations (nome text PRIMARY KEY)');
    for (const nome of (await readdir(pasta)).filter((n) => n.endsWith('.sql')).sort()) {
      const feita = await conexao.query('SELECT 1 FROM migrations WHERE nome = $1', [nome]);
      if (feita.rowCount) continue;
      await conexao.query('BEGIN');
      await conexao.query(await readFile(new URL(nome, pasta), 'utf8'));
      await conexao.query('INSERT INTO migrations VALUES ($1)', [nome]);
      await conexao.query('COMMIT');
      console.log(`Migration aplicada: ${nome}`);
    }
  } catch (e) {
    await conexao.query('ROLLBACK');
    throw e;
  } finally {
    conexao.release();
  }
}

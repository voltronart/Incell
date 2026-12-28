import { db } from '../db/pool.js';

export async function listar(categoria?: string) {
  const r = await db.query(
    'SELECT * FROM produtos WHERE $1::text IS NULL OR categoria = $1 ORDER BY id',
    [categoria ?? null],
  );
  return r.rows;
}

export async function buscar(id: number) {
  const r = await db.query('SELECT * FROM produtos WHERE id = $1', [id]);
  return r.rows[0];
}

export async function buscarVarios(ids: number[]) {
  const r = await db.query('SELECT * FROM produtos WHERE id = ANY($1::int[])', [ids]);
  return r.rows;
}

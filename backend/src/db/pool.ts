import pg from 'pg';

export const db = new pg.Pool({ connectionTimeoutMillis: 3000 }); // lê as variáveis PG*
db.on('error', (e) => console.error(e.message));

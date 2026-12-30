import { app } from './app.js';
import { migrar } from './db/migrate.js';

const PORTA = Number(process.env.PORT) || 3000;

try {
  await migrar();

  app.listen(PORTA, () => {
    console.log(`[INCELL] API iniciada na porta ${PORTA}`);
  });
} catch (erro) {
  console.error('[INCELL] Erro ao iniciar a aplicação:', erro);
  process.exit(1);
}
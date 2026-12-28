import { app } from './app.js';
import { migrar } from './db/migrate.js';

await migrar();
app.listen(3000, () => console.log('API na porta 3000'));

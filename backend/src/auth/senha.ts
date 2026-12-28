import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derivar = promisify(scrypt) as (senha: string, sal: string, tamanho: number) => Promise<Buffer>;

export async function gerarHash(senha: string) {
  const sal = randomBytes(16).toString('hex');
  return `${sal}:${(await derivar(senha, sal, 64)).toString('hex')}`;
}

export async function conferir(senha: string, guardado: string) {
  const [sal, hash] = guardado.split(':');
  return timingSafeEqual(await derivar(senha, sal, 64), Buffer.from(hash, 'hex'));
}

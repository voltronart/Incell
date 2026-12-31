
const enderecoApi = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export function urlApi(caminho: string): string {
  return `${enderecoApi}${caminho.startsWith('/') ? caminho : `/${caminho}`}`;
}

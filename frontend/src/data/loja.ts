import { WHATSAPP } from '../config';

export const contact = {
  phoneDisplay: '(61) 99123-3866',
  phoneE164: WHATSAPP,
  instagram: '@incellcelular',
  instagramUrl: 'https://www.instagram.com/incellcelular/',
  address: 'QA 4, MC Lote 1, Loja 1',
  neighborhood: 'Planaltina, GO · 73752-104',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('QA 4 MC Lote 1 Loja 1, Planaltina, GO, 73752-104')}`,
};

export const nav = [
  { href: '#vitrine', id: 'vitrine', label: 'Vitrine' },
  { href: '#oficina', id: 'oficina', label: 'Oficina' },
  { href: '#contato', id: 'contato', label: 'Contato' },
];

export const services = [
  { id: 'tela', name: 'Troca de tela', eta: 'Sob avaliação' },
  { id: 'bateria', name: 'Bateria', eta: 'Sob avaliação' },
  { id: 'conector', name: 'Conector de carga', eta: 'Sob avaliação' },
  { id: 'camera', name: 'Câmera', eta: 'Sob avaliação' },
  { id: 'placa', name: 'Não liga / placa', eta: 'Diagnóstico antes de qualquer peça' },
];

export const whatsAppLink = (mensagem: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

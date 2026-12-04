// Configuração centralizada da URL do backend.
// Para conectar tanto o site local quanto o Cloudflare ao seu backend local,
// cole abaixo a URL HTTPS do seu túnel (ex: 'https://abcd-1234.ngrok-free.app' ou 'https://meu-acervo.loca.lt').
const TUNNEL_URL = 'https://dlbks-200-17-101-168.free.pinggy.net';

const fallbackUrl = ['localhost', '127.0.0.1', ''].includes(window.location.hostname)
  ? 'http://localhost:3000'
  : window.location.origin;

window.API_BASE_URL = (window.API_BASE_URL || TUNNEL_URL || fallbackUrl).replace(/\/+$/, '');

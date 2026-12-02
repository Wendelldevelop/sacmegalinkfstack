// A página inicial é servida por public/index.html (ver next.config.mjs).
// Este arquivo só existe porque o Next.js exige uma página no app/.
export default function Page() {
  return (<p><a href="/index.html">Abrir a Central do Assinante</a></p>);
}

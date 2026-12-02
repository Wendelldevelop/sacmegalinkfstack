/** A central é um arquivo HTML estático em public/index.html.
 *  Esta regra faz a página inicial ("/") abrir a central. */
const nextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
  async headers() {
    return [
      // imagens e ícones: guardados no navegador por 7 dias
      { source: '/:file(.*\\.png)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      // a central: sempre confere se há versão nova, mas pode usar a guardada enquanto confere
      { source: '/(index.html)?', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, stale-while-revalidate=60' }] },
    ];
  },
};
export default nextConfig;

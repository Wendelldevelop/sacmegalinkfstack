/** A central é um arquivo HTML estático em public/index.html.
 *  Esta regra faz a página inicial ("/") abrir a central. */
const nextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
};
export default nextConfig;

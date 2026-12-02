# Central do Assinante · Megalink

Protótipo da nova Central do Assinante da Megalink Telecom (Jundiaí e região): uma central feita primeiro para o celular, que ajuda o cliente a resolver sozinho o que hoje gera ligação.

## Como abrir

- **No computador:** abra o `index.html` no navegador. Não precisa instalar nada.
- **Publicado:** os arquivos da raiz são um site estático. Na Vercel, importe este repositório sem comando de build e com a pasta de saída na raiz.

Este é um **ambiente de demonstração**: aceita qualquer usuário e senha, usa dados de exemplo e mostra o botão **Demonstração** para simular situações (fatura vencida, internet fora do ar, falha no bairro, técnico a caminho, manutenção, contrato para aceitar).

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A central completa (HTML, CSS e JavaScript num só arquivo) |
| `manifest.webmanifest`, `sw.js`, `icone-*.png` | Permitem instalar a central no celular como app, quando publicada |
| `docs/` | Documento explicativo, proposta, “o que mudou” e roteiro de teste em PDF |

## Configuração

No início do script do `index.html`, o objeto `CFG` reúne os dados da Megalink (WhatsApp, telefone, redes sociais, cidades atendidas) e a chave `demo`. Na versão oficial, `demo: false` desliga o modo demonstração, e a linha `<meta name="robots" content="noindex,nofollow">` deve ser removida.

Para funcionar com dados reais, a central precisa ser ligada ao sistema de gestão da Megalink, à gerência remota dos roteadores, ao banco (PIX e cartão) e ao WhatsApp Business.

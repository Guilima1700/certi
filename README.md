# CERTI em React
Aplicação React com Vite. Use Node.js 22.12 ou superior e npm.

```sh
npm ci
npm run dev
```

Para gerar o site estático, execute `npm run build`. Para conferir o resultado localmente, use `npm run preview`. A pasta `dist` contém os arquivos para hospedagem.

O catálogo, os filtros e o formulário funcionam no navegador. Para direcionar solicitações ao WhatsApp comercial, defina `VITE_WHATSAPP_COMERCIAL` em um arquivo `.env.local` na raiz, com o número confirmado no formato 55 + DDD + número, somente dígitos. Reinicie o Vite ou gere uma nova build após alterar o valor. Sem esse valor, o WhatsApp oferece a seleção do contato.

## Estrutura

- `src/servicos.js`: catálogo de serviços.
- `src/Cabecalho.jsx`: cabeçalho fixo, menu móvel e destaque da seção atual.
- `src/Abertura.jsx` e `src/percurso.js`: hero e animação de sair da casa ao rolar.
- `src/Catalogo.jsx`, `src/ComoFunciona.jsx`, `src/Duvidas.jsx`, `src/Rodape.jsx`, `src/Pedido.jsx`: seções e formulário de solicitação.
- `src/estilo.css`, `src/percurso.css`, `src/processo.css`: estilos, importados pelo Vite.

O site deve ser hospedado na raiz do domínio. Falta definir uma `og:image` (endereço absoluto) em `index.html` quando o domínio estiver definido.


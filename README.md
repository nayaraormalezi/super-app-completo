# SuperApp CAIXA Consórcio — protótipo navegável

React + Vite + TypeScript. Telas recriadas a partir do Figma "Masterfile - SuperApp" (página "Prototipo revisado").

## Rodar localmente
    npm install
    npm run dev

## Deploy na Vercel
1. Suba esta pasta para um repositório no GitHub e importe em vercel.com/new (preset Vite detectado automaticamente), ou
2. `npx vercel --prod` dentro da pasta.
Build: `npm run build` · Saída: `dist` · `vercel.json` já faz o rewrite de SPA.

## Estrutura
- `src/registry.tsx` — lista de todas as telas (alimenta o "Mapa de telas" no desktop)
- `src/screens/` — pos (pós-venda/financeiro), lance, sortudao, solic, vendas
- `src/ui.tsx` / `src/styles.css` — componentes e tokens (cores, tipografia, raios do DS)
- Imagens: placeholders amarelos tracejados. Exporte do Figma para `public/img/` e troque o componente `Placeholder`.

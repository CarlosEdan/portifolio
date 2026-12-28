# Portfólio de Carlos Edan

Feito com React, Vite, CSS puro e three.js (o vidro 3D da abertura).

## Rodar no computador

Precisa do Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev
```

## Mudar os dados

Tudo fica em `src/dados.js`. Os prints e o currículo em PDF vão na pasta `public`.

As cores ficam no começo de `src/estilos.css`. Se mudar `--fundo-inicio`, mude também `fundo` em `src/cenaVidro.js`.

## Colocar no ar

**Vercel ou Netlify:** suba esta pasta para um repositório no GitHub, importe o repositório no site e confirme. Os dois reconhecem o Vite sozinhos (comando `npm run build`, pasta `dist`).

**Sem GitHub:** rode `npm run build` e arraste a pasta `dist` para https://app.netlify.com/drop

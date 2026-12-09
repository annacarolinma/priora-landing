# Priora, landing page

Landing page do Priora feita com React, Vite e GSAP (ScrollTrigger).
Engenharia de Software · PUC Campinas.

## Rodar no seu computador

Precisa do Node.js 18 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/
npm run preview  # testa o build local
```

## Subir no GitHub

Crie um repositório vazio no GitHub (sem README) e, dentro desta pasta:

```bash
git init
git add .
git commit -m "Landing page do Priora"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/priora-landing.git
git push -u origin main
```

## Publicar na Vercel

1. Entre em vercel.com com sua conta do GitHub.
2. Clique em **Add New → Project** e escolha o repositório `priora-landing`.
3. A Vercel reconhece o Vite sozinha (Build: `npm run build`, Output: `dist`). Clique em **Deploy**.

A cada `git push` na branch `main` o site é publicado de novo.

## Onde mexer

- `src/components/` : uma seção por arquivo (Hero, Problem, Heard, How, Simulator, Split, Results, Platform, Cards, Final).
- `src/index.css` : cores, fontes e layout (variáveis no topo, em `:root`).
- `src/lib/gsap.js` : configuração do GSAP e o hook `useGsap`. Quem usa "reduzir movimento" no sistema vê a página sem animações.
- `public/img/` : capturas de tela do sistema.

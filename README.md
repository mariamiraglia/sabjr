# CJR: Rumo ao Sábado Junior

Versão Vite + Phaser pronta para rodar localmente e para deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra o link que aparecer no terminal, normalmente `http://localhost:5173`.

## Deploy na Vercel

Se a raiz do repositório for esta pasta, a Vercel deve detectar Vite automaticamente.

Configurações recomendadas:

- Framework Preset: Vite
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

Se o repositório tiver uma pasta acima e o projeto estiver dentro de `cjr_rumo_sabado_junior_vite_phaser_vercel_ready`, ajuste o **Root Directory** na Vercel para essa pasta.

## Controles

- Espaço / ↑ / W: pular
- D / →: acelerar
- R: reiniciar

A corrida não permite voltar. Se passou do item, passou.

# Antoniele Santos Beauty Studio

Site editorial em Next.js (App Router), TypeScript e Tailwind CSS para o **Antoniele Santos Beauty Studio** (`/`) e o curso **Manicure Perfeita** (`/curso`).

## Como editar textos, preços, WhatsApp e checkout

Todo o conteúdo editável fica centralizado em um único arquivo:

`src/data/content.ts`

- **WhatsApp, Instagram e endereço**: edite `SITE_CONFIG`.
- **Serviços e valores por categoria**: edite `STUDIO_CONTENT.services.categories` (`01 Nail Design`, `02 Sobrancelhas`, `03 Cílios`, `04 Depilação Facial`). Cada categoria gera automaticamente o link de WhatsApp com mensagem pronta.
- **Galeria e depoimentos**: edite `STUDIO_CONTENT.results` e `STUDIO_CONTENT.testimonials`.
- **Curso Manicure Perfeita**: edite `COURSE_CONTENT.checkoutUrl` (link único de checkout), `COURSE_CONTENT.modules`, `COURSE_CONTENT.enrollment` (valor/parcelamento) e `COURSE_CONTENT.faq`.

## Como trocar as fotos

As imagens estão em `public/images/`, nomeadas pelo conteúdo esperado (ex.: `servico-sobrancelhas.jpg`, `servico-cilios-lash-lifting.jpg`, `sobre-antoniele-studio.jpg`, `curso-hero-antoniele.jpg`). Basta substituir o arquivo mantendo o mesmo nome e proporção (`4:5` ou `3:4`).

O logotipo oficial e suas variações (`logo-full-white.png`, `logo-full-cacau.png`, `monogram-as-*`, `script-beauty-studio-taupe.png`) ficam em `public/brand/`.

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

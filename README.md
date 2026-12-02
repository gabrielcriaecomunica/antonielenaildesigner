# Antoniele Santos Beauty Studio

Site editorial de duas páginas desenvolvido em Next.js (App Router), TypeScript e Tailwind CSS para o **Antoniele Santos Beauty Studio** (`/`) e para o curso **Manicure Perfeita** (`/curso`).

## Como editar textos, links, preços e WhatsApp

Todo o conteúdo editável fica centralizado em um único arquivo:

`src/data/content.ts`

Nele você pode atualizar diretamente:

- **WhatsApp**: altere `SITE_CONFIG.whatsappNumber` (somente números, com `55` + DDD, ex: `"5511999999999"`), `SITE_CONFIG.whatsappDisplay` e as mensagens padrão (`whatsappStudioMessage` e `whatsappCourseMessage`).
- **Instagram e endereço**: edite `SITE_CONFIG.instagramHandle`, `SITE_CONFIG.instagramUrl` e `SITE_CONFIG.address`.
- **Preços e serviços do studio**: edite `STUDIO_CONTENT.services.items` (`price`, `duration`, `description`).
- **Depoimentos**: substitua os itens ilustrativos em `STUDIO_CONTENT.testimonials.items`.
- **Curso Manicure Perfeita**: edite módulos (`COURSE_CONTENT.modules.items`), investimento (`COURSE_CONTENT.pricing`), link de matrícula (`COURSE_CONTENT.checkoutUrl`) e perguntas frequentes (`COURSE_CONTENT.faq.items`).

## Como trocar as fotos

Todas as imagens do projeto estão em `public/images/`, nomeadas conforme a cena e a proporção esperada (`3:4` ou `4:5`).

Para substituir uma imagem placeholder por uma foto real:

1. Salve a foto final em `.jpg` (ou `.webp`) mantendo exatamente o mesmo nome do arquivo dentro de `public/images/` (por exemplo, `hero-alongamento-nude.jpg`).
2. Prefira fotos em luz natural lateral, fundo neutro (linho, mármore claro, tecido cru) e proporção vertical (`3:4` para destaques e retratos, `4:5` para serviços, galeria e módulos).
3. Não é preciso ajustar contraste ou grão manualmente nas fotos — o componente `EditorialImage` já aplica tratamento sutil de grão (3%) e saturação equilibrada.

## Desenvolvimento e build

```bash
npm install
npm run dev
npm run build
```

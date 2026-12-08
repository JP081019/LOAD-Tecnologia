# Estrutura do projeto LOAD

Site institucional em React, TypeScript e Vite, com uma página. `src/App.tsx` define a ordem das seções e `src/main.tsx` carrega a aplicação e as fontes. Não há roteador, backend nem biblioteca de animação.

| Para alterar | Onde mexer |
| --- | --- |
| Cabeçalho, menu mobile, tema e seção ativa | `src/components/layout/Header.tsx` e `src/styles/header.css`. O tema inicial é definido em `index.html`, antes da primeira pintura. |
| Hero, linha temporal e galeria | Abertura em `App.tsx`; `Journey.tsx`, `Workbench.tsx` e `DeviceGallery.tsx` em `src/components/hero/`. Textos das etapas e caminhos das imagens em `src/data/stages.ts`; estilos em `src/styles/hero.css`. |
| Serviços e Tecnologias | `src/components/site/ServicesSection.tsx` e `TechnologiesSection.tsx`. Textos e opções em `src/data/loadSite.ts`; catálogo em `src/styles/services.css`. |
| Projetos, FAQ, Sobre e Contato | `ProjectMarquee.tsx`, `FAQSection.tsx`, `AboutSection.tsx` e `ContactSection.tsx` em `src/components/site/`. Carrossel e acordeão usam `src/styles/site-sections.css`. |
| Rodapé | `src/components/layout/SiteFooter.tsx`; estilos em `src/styles/site-sections.css`. |
| Contatos, âncoras, clientes e perguntas | `src/data/loadSite.ts`. Os CTAs preenchem a mensagem, mas o visitante decide se envia. O link estático sem JavaScript fica em `index.html`. |
| Paleta, fontes e ícones | `src/styles/tokens.css`, `src/main.tsx` e `src/components/Icon.tsx`. |
| Arquivos AgendaPro | `public/Imagens/`. A página renderiza os WebPs; os PNGs originais foram mantidos. |

## Rodar e verificar

Na raiz do projeto, com Node.js e npm:

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Abra o endereço indicado pelo Vite. O build executa também o TypeScript e gera `dist/`. Para revisar alterações, confira os dois temas e teste a Hero, o menu, o catálogo, o carrossel, o FAQ e o formulário em desktop e celular. Validar um endereço do WhatsApp não exige enviar uma mensagem.

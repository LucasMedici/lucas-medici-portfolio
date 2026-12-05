# Portfólio

[English](README.md) | **Português**

Código do meu site pessoal, [lucasmedici.vercel.app](https://lucasmedici.vercel.app).

<p>
  <img src="docs/screenshot-light.png" alt="Página inicial no tema claro" width="49%" />
  <img src="docs/screenshot-dark.png" alt="Página inicial no tema escuro" width="49%" />
</p>

É uma página única com minha experiência, projetos, formação, stack e contato, em português e inglês, com tema claro e escuro.

## Stack

- Next.js 16 (App Router), React 19 e TypeScript
- Tailwind CSS 4
- lucide-react e react-icons
- Vercel para hospedagem e analytics

## Como rodar

Precisa do Node.js 20.9 ou mais recente.

```bash
git clone https://github.com/LucasMedici/lucas-medici-portfolio.git
cd lucas-medici-portfolio
npm install
npm run dev
```

O site abre em [http://localhost:3000](http://localhost:3000).

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Roda o ESLint |

## Estrutura do projeto

```text
src/
├── app/           # layout, página inicial, metadados, robots.txt, sitemap e imagem de Open Graph
├── assets/fonts/  # fontes usadas para gerar a imagem de Open Graph
├── components/    # um componente por seção da página, peças compartilhadas em ui/
├── data/          # conteúdo do site
└── lib/           # hooks de tema e idioma, scripts do <head>, helpers de SEO
public/            # foto de perfil e imagens dos projetos
docs/              # prints do README
```

Todo o texto fica em `src/data/`, então mudar o conteúdo não mexe nos componentes:

| Arquivo | Conteúdo |
| --- | --- |
| `translations.ts` | Textos da interface, hero, experiência, sobre e contato |
| `projects.ts` | Projetos: imagem, stack, links, nome e descrição |
| `learning.ts` | Graduação e cursos |
| `skills.ts` | Stack, agrupada por categoria |
| `profile.ts` | Nome, foto, e-mail e redes sociais |

O português é o texto de origem, e cada item guarda a versão em inglês ao lado.

## Idioma e tema

Na primeira visita, o idioma segue o navegador (qualquer variante de português abre em português, o resto em inglês) e o tema segue a configuração do sistema. Os dois podem ser trocados no cabeçalho, e a escolha fica salva no `localStorage`.

O HTML é renderizado em português. Dois scripts inline no `<head>` rodam antes da primeira pintura: o `themeScript.ts` aplica o tema e o `localeScript.ts` esconde a página até o React renderizar o texto em inglês. Assim a página nunca pisca no tema ou idioma errado.

## Deploy

A Vercel faz deploy de cada push na `main`, e cada pull request ganha uma URL de preview. Os builds de preview servem um `robots.txt` que bloqueia os buscadores.

A página tem URL canônica, sitemap, JSON-LD de `Person` e imagem de Open Graph gerada com `next/og`. Todos usam `https://lucasmedici.vercel.app` por padrão; para usar outro domínio, defina `NEXT_PUBLIC_SITE_URL`.

## Licença

Todos os direitos reservados. O código é público para consulta; o conteúdo, as fotos e as imagens são meus.

Contato: [LinkedIn](https://www.linkedin.com/in/lucasmedici) · [GitHub](https://github.com/LucasMedici) · lucasrpmedici@gmail.com

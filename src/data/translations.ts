import type { SkillCategory } from "@/data/skills";
import type { Locale } from "@/lib/useLocale";

/**
 * UI copy per locale.
 *
 * pt-br is the source of truth; en is its translation, reviewed in issue #2.
 */
const translations = {
  en: {
    nav: {
      experience: "Experience",
      projects: "Projects",
      learning: "Education",
      skills: "Stack",
      about: "About",
      contact: "Contact",
    },
    language: {
      groupLabel: "Language",
    },
    theme: {
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme",
    },
    menu: {
      label: "Menu",
    },
    hero: {
      role: "Software Engineer",
      location: "Brazil",
      summary:
        "I build backend and web systems with Java, Spring Boot, Node.js, and TypeScript. Beyond the code, I handle the architecture and work with clients to define what gets built.",
      photoAlt: "Photo of Lucas Medici",
    },
    about: {
      title: "About",
      paragraphs: [
        "I got into technology early, writing Minecraft plugins and making small games in Unity and Construct 2. That's how I found out I enjoyed programming, and it eventually became my job.",
        "What I enjoy most at work are the problems that make you understand the context before jumping into code: figuring out the best approach, making technical decisions, and landing on simple solutions, even when the problem isn't.",
        "Outside of code, I'm passionate about football: I follow leagues from all over the world and play it too. I'm into games and tech in general, and every now and then I turn an idea that comes from pure curiosity into a small project.",
      ],
    },
    experience: {
      title: "Experience",
      entries: [
        {
          id: "nexus-geoengenharia",
          company: "Nexus GeoEngenharia",
          role: "Lead Developer & Project Manager",
          period: "2024 - Present",
          summary:
            "I joined as an intern and I'm now the team's main developer. I own the API architecture, " +
            "business rules, and integrations across the backend and web systems, and I also manage " +
            "projects.",
          highlights: [
            "Led the migration of a legacy Visual Basic system to a web platform.",
            "Designed the architecture of the work order system: REST APIs, status workflows, and business rules.",
            "Contributed to the IoT monitoring platform, with Python services and anomaly detection.",
            "Gather requirements directly with clients and users.",
          ],
          stack: [
            "Next.js",
            "Node.js",
            "Java",
            "Spring Boot",
            "Python",
            "TypeScript",
            "PostgreSQL",
            "AWS",
            "Linux",
            "Docker",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      description:
        "Some of the projects I've built to explore ideas, solve problems, and put things into practice.",
    },
    learning: {
      title: "Education",
    },
    skills: {
      title: "Stack",
      groups: {
        LANGUAGES: "Languages",
        "BACKEND & APIs": "Backend",
        "FRONTEND & MOBILE": "Frontend & mobile",
        "DATABASES & ORM": "Data",
        "AI & MACHINE LEARNING": "AI",
        "CLOUD & INFRASTRUCTURE": "Infra",
        "MESSAGING & MEDIA PROCESSING": "Messaging & media",
      } satisfies Record<SkillCategory, string>,
    },
    contact: {
      title: "Want to build something?",
      description:
        "The fastest ways to reach me. I'm always up for a chat, whether it's about a project, a role, or an idea that's still on the drawing board.",
      cardTitle: "Email is the fastest way",
      cardDescriptionPrefix: "Drop me a line at ",
      cardDescriptionSuffix: " and I'll get back to you as soon as possible.",
      sendEmail: "Send an email",
      emailLabel: "Email",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
  "pt-br": {
    nav: {
      experience: "Experiência",
      projects: "Projetos",
      learning: "Formação",
      skills: "Stack",
      about: "Sobre",
      contact: "Contato",
    },
    language: {
      groupLabel: "Idioma",
    },
    theme: {
      toDark: "Mudar para o tema escuro",
      toLight: "Mudar para o tema claro",
    },
    menu: {
      label: "Menu",
    },
    hero: {
      role: "Engenheiro de Software",
      location: "Brasil",
      summary:
        "Desenvolvo sistemas backend e web com Java, Spring Boot, Node.js e TypeScript. Além do código, cuido da arquitetura e trabalho junto com o cliente para definir o que vai ser construído.",
      photoAlt: "Foto de Lucas Medici",
    },
    about: {
      title: "Sobre",
      paragraphs: [
        "Meu interesse por tecnologia começou cedo, desenvolvendo plugins para Minecraft e pequenos jogos em Unity e Construct 2. Foi criando essas coisas que descobri o gosto por programação, e de lá pra cá isso virou minha profissão.",
        "O que mais gosto no trabalho são os problemas que exigem entender o contexto antes de sair escrevendo código: pensar na melhor abordagem, tomar decisões técnicas e chegar a soluções simples, mesmo quando o problema não é.",
        "Fora do código, sou apaixonado por futebol: acompanho o que rola pelo mundo todo e também jogo. Curto games e tecnologia em geral, e de vez em quando transformo alguma ideia que surge por curiosidade em um pequeno projeto.",
      ],
    },
    experience: {
      title: "Experiência",
      entries: [
        {
          id: "nexus-geoengenharia",
          company: "Nexus GeoEngenharia",
          role: "Desenvolvedor Líder & Gestor de Projetos",
          period: "2024 - hoje",
          summary:
            "Entrei como estagiário e hoje sou o principal desenvolvedor do time. Cuido da arquitetura " +
            "das APIs, das regras de negócio e das integrações dos sistemas backend e web, e também " +
            "faço a gestão de projetos.",
          highlights: [
            "Liderei a migração de um sistema legado em Visual Basic para uma plataforma web.",
            "Arquitetei o sistema de ordens de serviço: APIs REST, fluxos de status e regras de negócio.",
            "Participei do desenvolvimento da plataforma de monitoramento IoT, com serviços em Python e detecção de anomalias.",
            "Levanto requisitos direto com os clientes e usuários dos sistemas.",
          ],
          stack: [
            "Next.js",
            "Node.js",
            "Java",
            "Spring Boot",
            "Python",
            "TypeScript",
            "PostgreSQL",
            "AWS",
            "Linux",
            "Docker",
          ],
        },
      ],
    },
    projects: {
      title: "Projetos",
      description:
        "Alguns dos projetos que construí para explorar ideias, resolver problemas e colocar coisas em prática.",
    },
    learning: {
      title: "Formação",
    },
    skills: {
      title: "Stack",
      groups: {
        LANGUAGES: "Linguagens",
        "BACKEND & APIs": "Backend",
        "FRONTEND & MOBILE": "Front & mobile",
        "DATABASES & ORM": "Dados",
        "AI & MACHINE LEARNING": "IA",
        "CLOUD & INFRASTRUCTURE": "Infra",
        "MESSAGING & MEDIA PROCESSING": "Mensageria & mídia",
      } satisfies Record<SkillCategory, string>,
    },
    contact: {
      title: "Quer construir algo?",
      description:
        "As formas mais rápidas de falar comigo. Estou sempre disposto a bater um papo, seja sobre um projeto, uma vaga ou uma ideia que ainda está no papel.",
      cardTitle: "O jeito mais rápido é por e-mail",
      cardDescriptionPrefix: "Me manda uma mensagem em ",
      cardDescriptionSuffix: " e eu retorno o mais rápido possível.",
      sendEmail: "Enviar um e-mail",
      emailLabel: "E-mail",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      backToTop: "Voltar ao topo",
    },
  },
} as const;

export type Translations = (typeof translations)["en"];

export function t(locale: Locale): Translations {
  return translations[locale] as unknown as Translations;
}

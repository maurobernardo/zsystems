import type { Language } from './translations'

export const CONTACT = {
  phone: '+258 87 010 7006',
  tel: 'tel:+258870107006',
  email: 'info@zsystems.online',
  wa: 'https://wa.me/258870107006',
  waText: (msg: string) => `https://wa.me/258870107006?text=${encodeURIComponent(msg)}`,
  address: 'Ponta-Gea, Beira, Moçambique',
  maps: 'https://www.google.com/maps/search/?api=1&query=Ponta+Gea,+Beira,+Mo%C3%A7ambique',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/share/1891R3wjg9/' },
    { name: 'Instagram', href: 'https://www.instagram.com/zsystems9' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/z-systemss/' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@zsystems9' },
  ],
}

export type Project = {
  id: string; title: string; category: string; description: string
  technologies: string[]; image: string; link: string | null; gallery: string | null; count: number
}

const projectsBase = [
  { id: 'agro', title: 'Agro Tech Mozambique', technologies: ['React', 'Next.js', 'Tailwind CSS'], image: '/Projectos/Agro/1.webp', link: 'https://agro-tech-mozambique.vercel.app/', gallery: '/Projectos/Agro', count: 9 },
  { id: 'bioclean', title: 'BioClean Environment', technologies: ['React', 'Next.js', 'Tailwind CSS'], image: '/Projectos/Bio/1.webp', link: 'https://bioclean-environment.vercel.app/pt', gallery: '/Projectos/Bio', count: 8 },
  { id: 'ucm', title: 'Sistema Académico UCM-FEG', technologies: ['React', 'TypeScript', 'Laravel', 'PHP'], image: '/images/UCM.webp', link: null, gallery: '/Projectos/UCM', count: 9 },
  { id: 'deyril', title: 'Deyril Marlon', technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'], image: '/images/Deyril.webp', link: 'https://deyril-marlon.vercel.app/', gallery: '/Projectos/Deyril', count: 9 },
  { id: 'samson', title: 'Samson Chifamba', technologies: ['React', 'Tailwind CSS'], image: '/images/Samson.webp', link: 'https://samson-chifamba.vercel.app/', gallery: '/Projectos/Samson', count: 12 },
  { id: 'feg', title: 'Gestão de Projectos FEG', technologies: ['Laravel', 'PHP'], image: '/images/Feg.webp', link: null, gallery: null, count: 0 },
]

const projectsText = {
  pt: {
    agro: ['Website empresarial', 'Website institucional da Agro Tech Mozambique, com serviços, projectos e presença digital no sector agrícola.'],
    bioclean: ['Website empresarial', 'Website institucional da BioClean Environment, com as soluções e serviços ambientais da empresa.'],
    ucm: ['Sistema web', 'Acesso às informações académicas dos estudantes, com assistente virtual por voz para responder a dúvidas.'],
    deyril: ['Portfólio', 'Portfólio pessoal em PT/EN, modo claro e escuro e chatbot.'],
    samson: ['Portfólio', 'Portfólio profissional com modo claro e escuro, tradução PT/EN e mapa de localização.'],
    feg: ['Sistema de gestão', 'Gestão de projectos de fim de curso do Departamento de Arquitectura da UCM-FEG.'],
  },
  en: {
    agro: ['Corporate website', 'Corporate website for Agro Tech Mozambique, presenting its services, projects and digital presence in agriculture.'],
    bioclean: ['Corporate website', 'Corporate website for BioClean Environment, showing its environmental solutions and services.'],
    ucm: ['Web system', 'Gives students access to academic information, with a voice assistant that answers questions.'],
    deyril: ['Portfolio', 'Personal portfolio in PT/EN, light and dark mode, and a chatbot.'],
    samson: ['Portfolio', 'Professional portfolio with light and dark mode, PT/EN translation and a location map.'],
    feg: ['Management system', 'End-of-course project management for the UCM-FEG Architecture Department.'],
  },
} as const

export const getProjects = (lang: Language): Project[] =>
  projectsBase.map((p) => {
    const [category, description] = projectsText[lang][p.id as keyof (typeof projectsText)['pt']]
    return { ...p, category, description }
  })

export type MemberSocial = { name: 'github' | 'linkedin' | 'instagram' | 'youtube' | 'portfolio'; href: string }

export const team: { key: 'ceo' | 'marketing' | 'designer' | 'developer1' | 'developer2'; image: string; card: string; socials: MemberSocial[] }[] = [
  { key: 'ceo', card: '/images/team/card-ceo.webp', image: '/images/team/ceo.webp', socials: [
    { name: 'github', href: 'https://github.com/maurobernardo' },
    { name: 'linkedin', href: 'https://www.linkedin.com/in/mauro-bernardo-zibane-5619b427a/' },
    { name: 'portfolio', href: 'https://mauro-zibanee.vercel.app/' },
  ] },
  { key: 'marketing', card: '/images/team/card-daniel.webp', image: '/images/team/daniel.webp', socials: [
    { name: 'linkedin', href: 'https://www.linkedin.com/in/daniel-francisco-vilanculo-3751a0353/' },
    { name: 'youtube', href: 'https://www.youtube.com/@OlharCotidiano' },
  ] },
  { key: 'designer', card: '/images/team/card-vandro.webp', image: '/images/team/vandro.webp', socials: [
    { name: 'youtube', href: '#' },
    { name: 'linkedin', href: '#' },
    { name: 'instagram', href: '#' },
  ] },
  { key: 'developer1', card: '/images/team/card-frank.webp', image: '/images/team/frank.webp', socials: [
    { name: 'linkedin', href: 'https://www.linkedin.com/in/frank-walter-simbine-94833a339' },
    { name: 'instagram', href: 'https://www.instagram.com/frank_walter_9' },
    { name: 'portfolio', href: 'https://frank-walter-simbine.vercel.app/' },
  ] },
  { key: 'developer2', card: '/images/team/card-helton.webp', image: '/images/team/helton.webp', socials: [
    { name: 'instagram', href: 'https://www.instagram.com/heltoncjr' },
    { name: 'linkedin', href: 'https://www.linkedin.com/in/helton-cunha-0a7b98408' },
  ] },
]

export const COPY = {
  pt: {
    nav: { home: 'Início', team: 'Equipa', about: 'Sobre', services: 'Serviços', work: 'Projectos', contact: 'Contacto', cta: 'Pedir orçamento' },
    hero: {
      kicker: 'Empresa de tecnologia · Beira, Moçambique',
      title: ['Software que', 'trabalha pelo', 'seu negócio.'],
      sub: 'Websites, sistemas de gestão, aplicações e integrações. Desenhados à medida, construídos com código limpo e entregues com suporte.',
      primary: 'Falar no WhatsApp',
      secondary: 'Ver projectos',
      proof: 'Clientes em agricultura, ambiente, educação e hotelaria',
    },
    ticker: ['Websites', 'Sistemas web', 'Aplicações mobile', 'UI/UX', 'APIs', 'Dashboards', 'Hospedagem', 'Portais', 'Integrações'],
    manifesto: {
      kicker: 'Primeira impressão',
      title: 'O seu cliente decide em segundos se confia em si.',
      body: 'Um site lento, partido no telemóvel ou parado no tempo afasta quem estava pronto para comprar. A Z-Systems constrói presença digital que transmite confiança desde o primeiro clique.',
    },
    blink: { title: ['Um piscar', 'de olhos.'], body: 'O seu cliente decide em segundos se confia em si. Nesse tempo ele não lê uma linha. Ele sente. Um site com cara de amador passa a impressão de um negócio amador, e o cliente fecha o separador sem dar satisfação.' },
    pieces: {
      title: ['Cada peça', 'tem um lugar.'],
      text: 'Um site que {eye} prende o olhar, abre num {bolt} piscar, fica perfeito no {phone} telemóvel, aparece no {search} Google e leva o cliente directo para o {wa} WhatsApp num toque.',
      impact: 'Isso é impacto.',
      impactSub: 'É o que o seu cliente sente no primeiro segundo dentro do seu site.',
    },
    pains: {
      kicker: 'Sem perceber',
      title: 'O que um site amador faz ao seu {alert} negócio sem perceber.',
      items: [
        ['Parece pouco fiável.', 'Sem HTTPS, imagens esticadas e informação desactualizada fazem o cliente desconfiar.'],
        ['Parte no telemóvel.', 'A maioria das visitas vem do telemóvel. Se o layout falha, a visita acaba.'],
        ['Demora a abrir.', 'Cada segundo de espera é um cliente que fecha o separador.'],
        ['Não leva a lado nenhum.', 'Sem um caminho claro para o contacto, a visita não vira conversa.'],
      ],
    },
    about: {
      kicker: 'Sobre nós',
      title: 'Transformamos {bulb} ideias em soluções digitais.',
      body: 'Na Z-Systems, tecnologia é sinónimo de transformação. Somos uma empresa de desenvolvimento de software comprometida em criar soluções que simplificam processos, melhoram a experiência de quem usa e fazem o negócio crescer.',
      mission: 'A nossa missão é construir produtos inteligentes, escaláveis e fiáveis, sempre com foco na inovação.',
      values: [
        ['Clareza', 'Prazos, preços e âmbito definidos por escrito antes de começar.'],
        ['Qualidade', 'Código limpo, seguro e fácil de manter.'],
        ['Proximidade', 'Comunicação directa por WhatsApp, email e videochamada.'],
        ['Suporte', '30 dias de suporte gratuito após a entrega.'],
      ],
      more: 'Conhecer a empresa',
    },
    services: {
      kicker: 'Serviços',
      title: 'Tudo o que precisa para estar {globe} online e a {bolt} funcionar.',
      sub: 'Serviços completos em web, sistemas, mobile, design e infraestrutura.',
      items: [
        ['Desenvolvimento Web', ['Websites institucionais', 'Sistemas empresariais', 'Portais e plataformas web']],
        ['Sistemas à medida', ['Sistemas de gestão empresarial', 'Sistemas personalizados', 'Integração de sistemas']],
        ['Aplicações Mobile', ['Aplicações Android e iOS', 'Aplicações híbridas']],
        ['UI/UX Design', ['Design de interfaces', 'Experiência do utilizador', 'Design responsivo']],
        ['Infraestrutura', ['Hospedagem de sistemas', 'Deploy de aplicações', 'Integração de APIs']],
        ['Dashboards & Dados', ['Painéis de gestão', 'Relatórios automáticos', 'Visualização de dados']],
      ] as [string, string[]][],
      more: 'Ver todos os serviços',
    },
    receive: {
      kicker: 'O que recebe',
      title: 'O que vem {check} incluído quando fecha connosco.',
      items: [
        ['Design à medida', 'Nada de modelos prontos. Cada ecrã é desenhado para a sua marca.'],
        ['Perfeito no telemóvel', 'Abordagem mobile-first em telemóvel, tablet e computador.'],
        ['Pronto para o Google', 'SEO técnico, velocidade e metadados configurados.'],
        ['WhatsApp em cada secção', 'O cliente fala consigo com um toque.'],
        ['PT / EN', 'Conteúdo em português e inglês quando precisar.'],
        ['Suporte e formação', 'Ensinamos a sua equipa e ficamos disponíveis.'],
      ],
    },
    work: {
      kicker: 'Projectos',
      title: 'Trabalho que já está {rocket} no ar.',
      sub: 'Alguns projectos recentes para empresas, universidades e profissionais.',
      view: 'Ver projecto',
      visit: 'Abrir site',
      next: 'O próximo pode ser o seu.',
      all: 'Ver todos os projectos',
    },
    process: {
      kicker: 'Como funciona',
      title: 'Da primeira {chat} conversa ao sistema no ar, em quatro passos.',
      steps: [
        ['Reunião inicial', 'Conversamos para entender a sua visão, objectivos e necessidades. Sem compromisso, sem custo.'],
        ['Design & protótipo', 'Criamos wireframes e protótipos. Só avançamos para o código com a sua aprovação.'],
        ['Desenvolvimento', 'Código limpo, seguro e escalável, com actualizações semanais de progresso.'],
        ['Entrega & suporte', 'Lançamos, fazemos a formação e ficamos disponíveis para suporte contínuo.'],
      ],
    },
    team: { kicker: 'Equipa', title: 'As {users} pessoas por trás do código.', founder: 'Fundador', quote: 'Criei a Z-Systems para que empresas moçambicanas tenham tecnologia ao nível das melhores do mundo, feita por quem conhece a realidade local.', rest: 'A equipa' },
    testimonials: { kicker: 'Testemunhos', title: 'O que dizem os nossos {star} clientes.' },
    faq: {
      kicker: 'Dúvidas',
      title: 'Ainda com {help} dúvidas? Nós respondemos.',
      more: 'Tem outra pergunta? Fale connosco.',
      items: [
        ['Quanto custa um website ou sistema?', 'Depende da complexidade. Um website institucional começa nos 10.000 MT. Sistemas com base de dados e autenticação têm preço à medida. O orçamento é gratuito e sem compromisso.'],
        ['Qual é o prazo de entrega?', 'Um website simples pode ficar pronto em 1 a 2 semanas. Sistemas web completos levam entre 4 e 12 semanas. Os prazos ficam no contrato.'],
        ['Que tecnologias utilizam?', 'Next.js, React, Node.js, Jakarta EE (Java), Laravel/PHP, Tailwind CSS e bases de dados como MySQL e PostgreSQL. Escolhemos a stack certa para cada projecto.'],
        ['Oferecem suporte após a entrega?', 'Sim. 30 dias de suporte gratuito, depois planos mensais de manutenção com actualizações, backups e monitorização.'],
        ['Trabalham com clientes fora de Moçambique?', 'Sim. Trabalhamos remotamente por videochamada, email e WhatsApp, com pagamentos adaptados a cada região.'],
        ['O site fica optimizado para telemóvel?', 'Sim. Todos os projectos são mobile-first e optimizados para velocidade e SEO.'],
        ['Posso pedir alterações durante o desenvolvimento?', 'Sim. Há revisões em cada fase. Alterações menores dentro do âmbito não têm custo extra.'],
      ],
    },
    cta: { title: ['Já viu o trabalho.', 'Agora falta o seu.'], button: 'Começar no WhatsApp', msg: 'Olá Z-Systems! Gostaria de pedir um orçamento.' },
    contact: {
      kicker: 'Contacto',
      title: 'Vamos {code} construir algo juntos.',
      sub: 'Conte-nos o que precisa. Respondemos no mesmo dia útil.',
      form: { name: 'Nome completo', email: 'Email', phone: 'Telefone', company: 'Empresa', message: 'Mensagem', send: 'Enviar mensagem', sending: 'A enviar…' },
      ok: 'Obrigado! Entraremos em contacto em breve.',
      err: 'Não foi possível enviar. Tente novamente ou use o WhatsApp.',
      notConfigured: 'Formulário indisponível. Use o WhatsApp ou o email.',
      required: 'Preencha nome, email e mensagem.',
      hours: 'Seg-Sex 9:00-18:00 · Sáb 10:00-14:00',
    },
    footer: { tagline: 'Software à medida para empresas em Moçambique e além.', rights: 'Todos os direitos reservados.', privacy: 'Privacidade', terms: 'Termos', pages: 'Páginas', reach: 'Contacto', follow: 'Redes' },
    pages: {
      about: ['Sobre nós', 'Uma equipa jovem de Beira a construir tecnologia séria.'],
      services: ['Serviços', 'Do website ao sistema de gestão, tratamos de tudo.'],
      work: ['Projectos', 'Trabalho real, para clientes reais.'],
      contact: ['Contacto', 'Diga olá. O orçamento é gratuito.'],
    },
    back: 'Voltar',
  },
  en: {
    nav: { home: 'Home', team: 'Team', about: 'About', services: 'Services', work: 'Work', contact: 'Contact', cta: 'Get a quote' },
    hero: {
      kicker: 'Technology company · Beira, Mozambique',
      title: ['Software that', 'works for', 'your business.'],
      sub: 'Websites, management systems, apps and integrations. Custom designed, built with clean code and delivered with support.',
      primary: 'Chat on WhatsApp',
      secondary: 'See our work',
      proof: 'Clients in agriculture, environment, education and hospitality',
    },
    ticker: ['Websites', 'Web systems', 'Mobile apps', 'UI/UX', 'APIs', 'Dashboards', 'Hosting', 'Portals', 'Integrations'],
    manifesto: {
      kicker: 'First impression',
      title: 'Your customer decides in seconds whether to trust you.',
      body: 'A slow site, broken on mobile or stuck in the past drives away people who were ready to buy. Z-Systems builds a digital presence that earns trust from the first click.',
    },
    blink: { title: ['The blink', 'of an eye.'], body: 'Your customer decides in seconds whether to trust you. In that time they do not read a single line. They feel. An amateur-looking site signals an amateur business, and the customer closes the tab without a word.' },
    pieces: {
      title: ['Every piece', 'has its place.'],
      text: 'A site that {eye} catches the eye, opens in a {bolt} blink, looks perfect on {phone} mobile, shows up on {search} Google and takes the customer straight to {wa} WhatsApp in one tap.',
      impact: 'That is impact.',
      impactSub: 'It is what your customer feels in the first second on your site.',
    },
    pains: {
      kicker: 'Without noticing',
      title: 'What an amateur site does to your {alert} business unnoticed.',
      items: [
        ['It looks unreliable.', 'No HTTPS, stretched images and outdated info make customers suspicious.'],
        ['It breaks on mobile.', 'Most visits come from phones. If the layout fails, the visit ends.'],
        ['It loads slowly.', 'Every second of waiting is a customer closing the tab.'],
        ['It leads nowhere.', 'Without a clear path to contact, a visit never becomes a conversation.'],
      ],
    },
    about: {
      kicker: 'About us',
      title: 'We turn {bulb} ideas into digital solutions.',
      body: 'At Z-Systems, technology means transformation. We are a software company committed to building solutions that simplify processes, improve the user experience and grow businesses.',
      mission: 'Our mission is to build intelligent, scalable and reliable products, always focused on innovation.',
      values: [
        ['Clarity', 'Deadlines, prices and scope in writing before we start.'],
        ['Quality', 'Clean, secure, maintainable code.'],
        ['Closeness', 'Direct contact over WhatsApp, email and video calls.'],
        ['Support', '30 days of free support after delivery.'],
      ],
      more: 'About the company',
    },
    services: {
      kicker: 'Services',
      title: 'Everything you need to be {globe} online and {bolt} working.',
      sub: 'End-to-end services across web, systems, mobile, design and infrastructure.',
      items: [
        ['Web Development', ['Corporate websites', 'Business systems', 'Web portals and platforms']],
        ['Custom Systems', ['Enterprise management systems', 'Custom systems', 'Systems integration']],
        ['Mobile Apps', ['Android & iOS apps', 'Hybrid apps']],
        ['UI/UX Design', ['Interface design', 'User experience', 'Responsive design']],
        ['Infrastructure', ['Systems hosting', 'Application deploy', 'API integrations']],
        ['Dashboards & Data', ['Management dashboards', 'Automated reports', 'Data visualisation']],
      ] as [string, string[]][],
      more: 'All services',
    },
    receive: {
      kicker: 'What you get',
      title: 'What comes {check} included when you work with us.',
      items: [
        ['Custom design', 'No templates. Every screen is designed for your brand.'],
        ['Perfect on mobile', 'Mobile-first on phone, tablet and desktop.'],
        ['Google-ready', 'Technical SEO, speed and metadata set up.'],
        ['WhatsApp everywhere', 'Customers reach you in one tap.'],
        ['PT / EN', 'Content in Portuguese and English when you need it.'],
        ['Support & training', 'We train your team and stay available.'],
      ],
    },
    work: {
      kicker: 'Work',
      title: 'Work that is already {rocket} live.',
      sub: 'Recent projects for companies, universities and professionals.',
      view: 'View project',
      visit: 'Open site',
      next: 'The next one could be yours.',
      all: 'See all projects',
    },
    process: {
      kicker: 'How it works',
      title: 'From first {chat} chat to live system, in four steps.',
      steps: [
        ['Initial meeting', 'We talk to understand your vision, goals and needs. No commitment, no cost.'],
        ['Design & prototype', 'Wireframes and prototypes. We only write code after your approval.'],
        ['Development', 'Clean, secure, scalable code with weekly progress updates.'],
        ['Delivery & support', 'We launch, train your team and stay available for support.'],
      ],
    },
    team: { kicker: 'Team', title: 'The {users} people behind the code.', founder: 'Founder', quote: 'I started Z-Systems so Mozambican businesses can have world-class technology, built by people who know the local reality.', rest: 'The team' },
    testimonials: { kicker: 'Testimonials', title: 'What our {star} clients say.' },
    faq: {
      kicker: 'FAQ',
      title: 'Still have {help} questions? We answer.',
      more: 'Another question? Talk to us.',
      items: [
        ['How much does a website or system cost?', 'It depends on complexity. A corporate website starts at 10,000 MT. Systems with databases and authentication are priced individually. Quotes are free.'],
        ['How long does delivery take?', 'A simple website can be ready in 1-2 weeks. Full web systems take 4-12 weeks. Deadlines are in the contract.'],
        ['What technologies do you use?', 'Next.js, React, Node.js, Jakarta EE (Java), Laravel/PHP, Tailwind CSS and databases such as MySQL and PostgreSQL.'],
        ['Do you offer support after delivery?', 'Yes. 30 days of free support, then monthly maintenance plans with updates, backups and monitoring.'],
        ['Do you work with clients outside Mozambique?', 'Yes. We work remotely via video call, email and WhatsApp, with payments adapted to each region.'],
        ['Will my site be mobile optimised?', 'Yes. Every project is mobile-first and optimised for speed and SEO.'],
        ['Can I request changes during development?', 'Yes. There are reviews at every phase. Minor in-scope changes cost nothing extra.'],
      ],
    },
    cta: { title: ['You have seen the work.', 'Now it is your turn.'], button: 'Start on WhatsApp', msg: 'Hi Z-Systems! I would like a quote.' },
    contact: {
      kicker: 'Contact',
      title: "Let's {code} build something together.",
      sub: 'Tell us what you need. We reply the same business day.',
      form: { name: 'Full name', email: 'Email', phone: 'Phone', company: 'Company', message: 'Message', send: 'Send message', sending: 'Sending…' },
      ok: 'Thank you! We will get back to you soon.',
      err: 'Could not send. Try again or use WhatsApp.',
      notConfigured: 'Form unavailable. Please use WhatsApp or email.',
      required: 'Please fill in name, email and message.',
      hours: 'Mon-Fri 9:00-18:00 · Sat 10:00-14:00',
    },
    footer: { tagline: 'Custom software for businesses in Mozambique and beyond.', rights: 'All rights reserved.', privacy: 'Privacy', terms: 'Terms', pages: 'Pages', reach: 'Contact', follow: 'Social' },
    pages: {
      about: ['About us', 'A young team from Beira building serious technology.'],
      services: ['Services', 'From websites to management systems, we handle it all.'],
      work: ['Work', 'Real work, for real clients.'],
      contact: ['Contact', 'Say hello. Quotes are free.'],
    },
    back: 'Back',
  },
}

export const TESTIMONIALS = {
  pt: [
    { image: '/images/ceo1.webp', name: 'Manuel de Andrade', role: 'CEO, BioClean Environment', quote: 'A Z-Systems transformou a nossa presença digital com um sistema moderno, rápido e seguro. A equipa foi proactiva e manteve uma comunicação clara do início ao fim.' },
    { image: '/images/agro.webp', name: 'Celso Andre', role: 'CEO, Agro Tech Mozambique', quote: 'Conseguimos um website e plataformas web com design actual e excelente performance. O suporte técnico e a qualidade da entrega fizeram a diferença.' },
    { image: '/images/Samson1.webp', name: 'Samson Chifamba', role: 'IT Manager, Anantara', quote: 'Trabalhar com a Z-Systems foi muito profissional. Organizaram o processo, alinharam expectativas e entregaram um produto robusto e fácil de manter.' },
    { image: '/images/marlon.webp', name: 'Deyril Marlon', role: 'Analista Remoto, Data4Moz', quote: 'Criaram um portfólio com navegação fluida, tradução PT/EN e uma experiência visual premium. Recomendo pela qualidade e cuidado na entrega.' },
  ],
  en: [
    { image: '/images/ceo1.webp', name: 'Manuel de Andrade', role: 'CEO, BioClean Environment', quote: 'Z-Systems transformed our digital presence with a modern, fast and secure system. The team was proactive and communicated clearly from start to finish.' },
    { image: '/images/agro.webp', name: 'Celso Andre', role: 'CEO, Agro Tech Mozambique', quote: 'We got a website and web platforms with a modern design and excellent performance. Support and delivery quality made the difference.' },
    { image: '/images/Samson1.webp', name: 'Samson Chifamba', role: 'IT Manager, Anantara', quote: 'Working with Z-Systems was very professional. They organised the process, aligned expectations and delivered a robust, maintainable product.' },
    { image: '/images/marlon.webp', name: 'Deyril Marlon', role: 'Remote Analyst, Data4Moz', quote: 'They built a portfolio with smooth navigation, PT/EN translation and a premium visual experience. I recommend them for their quality and care.' },
  ],
}

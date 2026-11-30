export type LegalSection = { title: string; content?: string; items?: string[] }
export type LegalDoc = { title: string; updated: string; sections: LegalSection[] }
export type LegalKey = 'privacidade' | 'cookies' | 'termos'

export const LEGAL_UI = {
  pt: { updated: 'Última actualização', place: 'Beira, Moçambique', question: 'Tem alguma questão sobre este documento?', contact: 'Contactar-nos', links: { privacidade: 'Privacidade', cookies: 'Cookies', termos: 'Termos de Serviço' } },
  en: { updated: 'Last updated', place: 'Beira, Mozambique', question: 'Any questions about this document?', contact: 'Contact us', links: { privacidade: 'Privacy', cookies: 'Cookies', termos: 'Terms of Service' } },
}

export const LEGAL: Record<'pt' | 'en', Record<LegalKey, LegalDoc>> = {
  pt: {
    privacidade: {
      title: 'Política de Privacidade',
      updated: 'Janeiro 2026',
      sections: [
        { title: '1. Quem somos', content: 'A Z-Systems é uma empresa de tecnologia sediada em Ponta-Gea, Beira, Moçambique. Somos responsáveis pelo tratamento dos dados recolhidos através deste website (zsystems.online).' },
        { title: '2. Dados que recolhemos', content: 'Quando preenche o formulário de contacto, recolhemos: nome completo, endereço de email, número de telefone (opcional), nome da empresa (opcional) e mensagem. Estes dados são usados exclusivamente para responder ao seu pedido de contacto.' },
        { title: '3. Como usamos os seus dados', items: ['Responder às mensagens enviadas pelo formulário de contacto.', 'Fornecer informações sobre os nossos serviços quando solicitado.', 'Melhorar a qualidade do nosso website e serviços.', 'Não vendemos, alugamos nem partilhamos os seus dados com terceiros para fins comerciais.'] },
        { title: '4. Serviços de terceiros', content: 'Utilizamos o EmailJS (emailjs.com) para envio de mensagens do formulário de contacto. O EmailJS processa os dados de acordo com a sua própria política de privacidade. Os dados são transmitidos de forma segura via HTTPS e não são armazenados permanentemente pelo EmailJS.' },
        { title: '5. Cookies', content: 'Utilizamos cookies essenciais para o funcionamento do site (preferência de idioma, consentimento de cookies). Se aceitar todos os cookies, poderemos utilizar cookies analíticos para compreender como os visitantes interagem com o site. Veja a Política de Cookies para mais detalhes.' },
        { title: '6. Retenção de dados', content: 'Os dados submetidos através do formulário de contacto são mantidos apenas pelo tempo necessário para responder ao seu pedido, tipicamente não mais de 12 meses. Pode solicitar a eliminação dos seus dados em qualquer momento.' },
        { title: '7. Os seus direitos', items: ['Direito de acesso: solicitar uma cópia dos dados que temos sobre si.', 'Direito de rectificação: corrigir dados incorrectos.', 'Direito de apagamento: solicitar a eliminação dos seus dados.', 'Direito de oposição: opor-se ao tratamento dos seus dados.', 'Direito de portabilidade: receber os seus dados num formato estruturado.'] },
        { title: '8. Segurança', content: 'Implementamos medidas técnicas e organizacionais adequadas para proteger os seus dados pessoais contra acesso não autorizado, perda ou destruição. O nosso website utiliza HTTPS para encriptação de dados em trânsito.' },
        { title: '9. Contacto', content: 'Para exercer qualquer um dos seus direitos ou para questões sobre privacidade, contacte-nos através do formulário no nosso website ou por telefone: +258 87 010 7006.' },
        { title: '10. Alterações a esta política', content: 'Podemos actualizar esta política de privacidade periodicamente. A data da última actualização está indicada acima. Recomendamos que reveja esta página regularmente.' },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      updated: 'Dezembro 2026',
      sections: [
        { title: '1. O que são cookies', content: 'Cookies são pequenos ficheiros guardados no seu navegador quando visita um website. Servem para lembrar preferências e perceber como o site é usado. Também usamos armazenamento local do navegador (localStorage) com a mesma finalidade.' },
        { title: '2. Cookies essenciais', content: 'Necessários para o site funcionar e não podem ser desligados.', items: ['Preferência de idioma (PT/EN).', 'Registo da sua escolha no banner de cookies.'] },
        { title: '3. Cookies de análise', content: 'Só são usados se clicar em "Aceitar" no banner. Ajudam-nos a perceber que páginas são mais visitadas, de forma agregada.', items: ['Google Analytics 4, quando configurado.', 'Vercel Analytics e Speed Insights, que medem visitas e desempenho sem cookies de rastreio.'] },
        { title: '4. Serviços de terceiros', content: 'Ao clicar em links para WhatsApp, Google Maps ou redes sociais (Facebook, Instagram, LinkedIn, TikTok), sai do nosso site e passam a aplicar-se as políticas desses serviços.' },
        { title: '5. Como gerir os cookies', items: ['Escolha "Só essenciais" no banner para recusar cookies de análise.', 'Para voltar a ver o banner, apague os dados deste site nas definições do navegador.', 'Pode bloquear ou apagar cookies a qualquer momento nas definições do seu navegador.'] },
        { title: '6. Alterações', content: 'Podemos actualizar esta política quando mudarmos as ferramentas que usamos. A data no topo indica a última versão.' },
      ],
    },
    termos: {
      title: 'Termos de Serviço',
      updated: 'Dezembro 2026',
      sections: [
        { title: '1. Âmbito', content: 'Estes termos regulam a utilização do website zsystems.online. Os serviços contratados (websites, sistemas, aplicações, design e infraestrutura) regem-se também pela proposta e contrato assinados com cada cliente, que prevalecem em caso de conflito.' },
        { title: '2. Utilização do website', items: ['Pode navegar e usar o site para conhecer os nossos serviços e entrar em contacto.', 'Não é permitido usar o site para fins ilegais, enviar conteúdo malicioso ou tentar aceder a áreas não públicas.'] },
        { title: '3. Orçamentos e propostas', content: 'Os orçamentos são gratuitos e sem compromisso. Valores e prazos indicados no site são referências gerais; o preço e o prazo finais constam da proposta escrita enviada a cada cliente.' },
        { title: '4. Propriedade intelectual', content: 'Os textos, a marca Z-Systems, o logótipo e o design deste site pertencem à Z-Systems. Os projectos apresentados no portfólio pertencem aos respectivos clientes e são mostrados com fins ilustrativos.' },
        { title: '5. Ligações externas', content: 'O site contém ligações para sites de clientes e serviços de terceiros. Não somos responsáveis pelo conteúdo nem pelas políticas desses sites.' },
        { title: '6. Responsabilidade', content: 'Fazemos o possível para manter a informação correcta e o site disponível, mas não garantimos que esteja livre de erros ou interrupções.' },
        { title: '7. Lei aplicável', content: 'Estes termos regem-se pela lei da República de Moçambique.' },
        { title: '8. Contacto', content: 'Questões sobre estes termos: info@zsystems.online ou +258 87 010 7006.' },
      ],
    },
  },
  en: {
    privacidade: {
      title: 'Privacy Policy',
      updated: 'January 2026',
      sections: [
        { title: '1. Who we are', content: 'Z-Systems is a technology company based in Ponta-Gea, Beira, Mozambique. We are responsible for processing the data collected through this website (zsystems.online).' },
        { title: '2. Data we collect', content: 'When you fill in the contact form, we collect: full name, email address, phone number (optional), company name (optional) and message. This data is used only to reply to your contact request.' },
        { title: '3. How we use your data', items: ['To reply to messages sent through the contact form.', 'To provide information about our services when requested.', 'To improve the quality of our website and services.', 'We do not sell, rent or share your data with third parties for commercial purposes.'] },
        { title: '4. Third-party services', content: 'We use EmailJS (emailjs.com) to send contact form messages. EmailJS processes data under its own privacy policy. Data is transmitted securely over HTTPS and is not stored permanently by EmailJS.' },
        { title: '5. Cookies', content: 'We use essential cookies for the site to work (language preference, cookie consent). If you accept all cookies, we may use analytics cookies to understand how visitors use the site. See the Cookie Policy for details.' },
        { title: '6. Data retention', content: 'Data submitted through the contact form is kept only as long as needed to reply to your request, typically no longer than 12 months. You can ask for your data to be deleted at any time.' },
        { title: '7. Your rights', items: ['Right of access: request a copy of the data we hold about you.', 'Right to rectification: correct inaccurate data.', 'Right to erasure: request deletion of your data.', 'Right to object: object to the processing of your data.', 'Right to portability: receive your data in a structured format.'] },
        { title: '8. Security', content: 'We apply appropriate technical and organisational measures to protect your personal data against unauthorised access, loss or destruction. Our website uses HTTPS to encrypt data in transit.' },
        { title: '9. Contact', content: 'To exercise any of your rights or for privacy questions, contact us through the form on our website or by phone: +258 87 010 7006.' },
        { title: '10. Changes to this policy', content: 'We may update this privacy policy from time to time. The date of the last update is shown above. We recommend reviewing this page regularly.' },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      updated: 'December 2026',
      sections: [
        { title: '1. What cookies are', content: 'Cookies are small files stored in your browser when you visit a website. They remember preferences and help us understand how the site is used. We also use browser local storage (localStorage) for the same purpose.' },
        { title: '2. Essential cookies', content: 'Needed for the site to work and cannot be switched off.', items: ['Language preference (PT/EN).', 'Your choice in the cookie banner.'] },
        { title: '3. Analytics cookies', content: 'Only used if you click "Accept" in the banner. They help us see which pages are visited most, in aggregate.', items: ['Google Analytics 4, when configured.', 'Vercel Analytics and Speed Insights, which measure visits and performance without tracking cookies.'] },
        { title: '4. Third-party services', content: 'When you click links to WhatsApp, Google Maps or social networks (Facebook, Instagram, LinkedIn, TikTok), you leave our site and those services\' policies apply.' },
        { title: '5. Managing cookies', items: ['Choose "Essential only" in the banner to refuse analytics cookies.', 'To see the banner again, clear this site\'s data in your browser settings.', 'You can block or delete cookies at any time in your browser settings.'] },
        { title: '6. Changes', content: 'We may update this policy when we change the tools we use. The date at the top shows the latest version.' },
      ],
    },
    termos: {
      title: 'Terms of Service',
      updated: 'December 2026',
      sections: [
        { title: '1. Scope', content: 'These terms govern the use of the zsystems.online website. Contracted services (websites, systems, apps, design and infrastructure) are also governed by the proposal and contract signed with each client, which prevail in case of conflict.' },
        { title: '2. Use of the website', items: ['You may browse and use the site to learn about our services and get in touch.', 'You may not use the site for illegal purposes, send malicious content or try to access non-public areas.'] },
        { title: '3. Quotes and proposals', content: 'Quotes are free and without commitment. Prices and deadlines shown on the site are general references; the final price and deadline are in the written proposal sent to each client.' },
        { title: '4. Intellectual property', content: 'The texts, the Z-Systems brand, logo and design of this site belong to Z-Systems. Projects shown in the portfolio belong to their respective clients and are displayed for illustration.' },
        { title: '5. External links', content: 'The site contains links to client sites and third-party services. We are not responsible for the content or policies of those sites.' },
        { title: '6. Liability', content: 'We do our best to keep information accurate and the site available, but we do not guarantee it is free of errors or interruptions.' },
        { title: '7. Governing law', content: 'These terms are governed by the laws of the Republic of Mozambique.' },
        { title: '8. Contact', content: 'Questions about these terms: info@zsystems.online or +258 87 010 7006.' },
      ],
    },
  },
}

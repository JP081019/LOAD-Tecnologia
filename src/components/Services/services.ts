// Conteúdo editorial e assunto da conversa no WhatsApp de cada solução.
export const services = [
  {
    id: 'apps',
    category: 'Aplicativos multiplataforma',
    title: 'NO CELULAR, NO COMPUTADOR, NO RITMO DA SUA EMPRESA.',
    body: 'A LOAD desenvolve aplicativos para celular, web e computador, de acordo com os dispositivos e as necessidades de cada projeto. A solução acompanha a rotina da sua empresa.',
    cta: 'Quero um aplicativo',
    topic: 'um aplicativo multiplataforma para minha empresa',
    alt: 'Notebook, tablet e celular exibem o mesmo painel com um gráfico de atividade.',
  },
  {
    id: 'sales',
    category: 'Sistemas empresariais sob medida',
    title: 'SISTEMAS QUE SE ADAPTAM À SUA OPERAÇÃO.',
    body: 'Desenvolvemos sistemas personalizados para organizar processos, integrar informações e facilitar a rotina da sua empresa. Seja para vendas, estoque, gestão ou outras necessidades, a solução é construída de acordo com a forma como seu negócio funciona.',
    cta: 'Quero essa solução',
    topic: 'um sistema empresarial sob medida',
    alt: 'Painel de operação conecta os módulos de processos, gestão e integrações a uma visão geral.',
  },
  {
    id: 'offline',
    category: 'Operação offline',
    title: 'SEU SISTEMA CONTINUA FUNCIONANDO, MESMO SEM INTERNET',
    body: 'Desenvolvemos aplicativos mobile que podem trabalhar offline e com sincronização automática. Assim, você fica tranquilo onde estiver.',
    cta: 'Quero mais confiabilidade',
    topic: 'uma operação offline com sincronização de dados',
    alt: 'Um registro salvo no dispositivo segue para a nuvem quando a conexão retorna.',
  },
  {
    id: 'backend',
    category: 'Integrações e backend',
    title: 'TECNOLOGIA PENSADA PARA ESCALAR COM SEGURANÇA',
    body: 'A LOAD utiliza tecnologias como Flutter, Firebase, SQLite e integrações modernas para construir soluções robustas, rápidas e preparadas para crescer. A estrutura técnica é pensada para sustentar operação, desempenho e evolução contínua do produto.',
    cta: 'Quero estruturar meu projeto',
    topic: 'a estrutura técnica e as integrações do meu projeto',
    alt: 'Diagrama de módulos conecta uma aplicação Flutter ao SQLite local, ao Firebase e a integrações por API.',
  },
] as const
export type Service = (typeof services)[number]

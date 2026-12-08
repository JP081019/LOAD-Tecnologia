export const loadContact = {
  whatsappNumber: '5548991491615',
  phone: '(48) 99149-1615',
  email: 'luiz@load.tec.br',
  instagram: 'https://instagram.com/dorigonluiz',
  linkedin: 'https://linkedin.com/in/luizotaviodorigon',
} as const

// Codifica a mensagem para que acentos e quebras de linha cheguem intactos.
export function loadWhatsApp(message: string) {
  return 'https://wa.me/' + loadContact.whatsappNumber + '?text=' + encodeURIComponent(message)
}

export const whatsappUrl = loadWhatsApp(
  'Olá! Conheci a LOAD pelo site e tenho uma ideia de aplicativo ou sistema que gostaria de conversar com vocês.',
)

export function ideaMessage(name: string, type: string, idea: string) {
  return ['Olá! Sou ' + name.trim() + ' e conheci a LOAD pelo site.', type ? 'Tenho interesse em: ' + type + '.' : '', 'Minha ideia: ' + idea.trim()].filter(Boolean).join('\n')
}

export const navigation = [
  ['inicio', 'Início'], ['servicos', 'Serviços'], ['tecnologias', 'Tecnologias'], ['projetos', 'Projetos'],
  ['faq', 'FAQ'], ['sobre', 'Sobre'], ['contato', 'Contato'],
] as const

// Conteúdo comercial e mensagens específicas do catálogo de serviços.
export const serviceData = [
  {
    id: 'apps', label: 'Aplicativos multiplataforma', icon: 'mobile',
    question: 'Sua equipe precisa acessar informações em diferentes dispositivos?',
    title: 'Sua solução, onde seu negócio precisa.',
    description: 'Desenvolvemos aplicativos personalizados, com interfaces pensadas para as plataformas e rotinas de cada operação.',
    cta: 'Quero desenvolver um aplicativo',
    pitch: 'gostaria de conversar sobre o desenvolvimento de um aplicativo personalizado.',
  },
  {
    id: 'stock', label: 'Vendas e estoque', icon: 'boxes',
    question: 'Sua empresa ainda depende de planilhas ou controles separados?',
    title: 'Mais controle para vender e gerenciar.',
    description: 'Criamos sistemas personalizados para organizar produtos, vendas, movimentações e informações comerciais.',
    cta: 'Quero melhorar minha gestão',
    pitch: 'gostaria de conversar sobre um sistema para organizar minhas vendas e meu estoque.',
  },
  {
    id: 'systems', label: 'Sistemas web e desktop', icon: 'screen',
    question: 'Um sistema pronto não atende aos processos da sua empresa?',
    title: 'Seu processo merece uma solução própria.',
    description: 'Desenvolvemos ferramentas digitais de acordo com as atividades, regras e necessidades do seu negócio.',
    cta: 'Quero um sistema personalizado',
    pitch: 'gostaria de conversar sobre um sistema web ou desktop sob medida para minha empresa.',
  },
  {
    id: 'offline', label: 'Soluções offline', icon: 'sync',
    question: 'Sua operação precisa continuar mesmo quando a conexão falha?',
    title: 'Tecnologia preparada para sua rotina.',
    description: 'Desenvolvemos aplicações que podem utilizar armazenamento local e sincronização posterior, conforme os requisitos do projeto.',
    cta: 'Quero explorar essa solução',
    pitch: 'gostaria de entender quais funções do meu projeto poderiam operar offline e sincronizar depois.',
  },
] as const

export const technologies = [
  { title: 'Aplicações multiplataforma', items: ['Flutter', 'Dart', 'Angular'] },
  { title: 'Desenvolvimento e integração', items: ['Java', 'NestJS', 'APIs REST'] },
  { title: 'Dados e armazenamento', items: ['Firebase', 'Firestore', 'SQLite'] },
] as const

export const projectNames = ["IBS Sistemas","Code Bloom","Bebidas Netto","Papelaria Juliana","Hotel e Churrascaria Kretzer","Madeireira Dorigon"] as const

export const questions = [
  ['Que tipos de aplicativos e sistemas a LOAD desenvolve?', 'A LOAD trabalha com soluções digitais personalizadas, incluindo aplicativos, sistemas empresariais, ferramentas de gestão e aplicações para diferentes plataformas.'],
  ['Preciso ter minha ideia totalmente definida?', 'Não. Você pode apresentar sua necessidade ou ideia inicial para que seja possível conversar sobre os caminhos de desenvolvimento.'],
  ['A LOAD atende empresas de outras cidades?', 'Sim. A LOAD está localizada em Rio do Sul, Santa Catarina, e pode atender clientes remotamente em outras regiões do Brasil.'],
  ['É possível desenvolver soluções para diferentes dispositivos?', 'Sim. Dependendo dos requisitos, o projeto pode contemplar plataformas mobile, web e desktop.'],
  ['Um sistema pode funcionar sem internet?', 'Determinadas funcionalidades podem ser desenvolvidas para uso offline, com armazenamento local e sincronização posterior. A viabilidade depende das necessidades do projeto.'],
  ['Como são definidos o prazo e o orçamento?', 'O escopo, a complexidade e os requisitos precisam ser compreendidos antes de estabelecer uma proposta.'],
  ['Posso conversar diretamente sobre minha necessidade?', 'Sim. A LOAD valoriza o contato direto para compreender o projeto e avaliar possíveis soluções.'],
] as const

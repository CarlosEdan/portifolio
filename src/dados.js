// ─────────────────────────────────────────────────────────────
//  EDITE SÓ ESTE ARQUIVO para mudar as informações do site.
//  Campo vazio ('') some da página: nenhum botão fica quebrado.
// ─────────────────────────────────────────────────────────────

export const perfil = {
  nome: 'Carlos Edan',
  nomeCompleto: 'Carlos Edan Assis Sousa',
  cargo: 'Desenvolvedor Web Jr.',
  resumo:
    'Desenvolvo em JavaScript e React e testo o que entrego. Formado em Desenvolvimento Web pela Trybe, curso Análise e Desenvolvimento de Sistemas na Estácio.',
  disponibilidade: 'Disponível para começar em 2027',
  cidade: 'Salvador, BA',
  email: 'karlozedan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/carlosedan',
  github: 'https://github.com/CarlosEdan',
  // Só números, com 55 e DDD. Ao preencher, o botão do WhatsApp aparece.
  whatsapp: '',
  // Coloque o PDF na pasta public e escreva aqui: './curriculo.pdf'
  curriculo: './curriculo.pdf',
}

// Cards do carrossel. Para incluir um projeto, copie um bloco e troque os textos.
// destaque: true  o carrossel abre neste card (use em um só).
// imagem: ''      coloque um print na pasta public e escreva './meu-projeto.png'.
//                 Sem imagem, aparece a ilustração indicada em "arte":
//                 'receitas', 'fiscal', 'equipe' ou 'documentos'.
// codigo e demo   links do repositório e do projeto no ar.
export const cartoes = [
  {
    titulo: 'Gerente fiscal',
    periodo: 'Supermercado Fagundes, Muritiba, 2020 a 2021',
    descricao: 'Organização de processos e controle de indicadores nas rotinas fiscais e operacionais.',
    rotulo: 'O que levo para o código',
    aprendizado: 'atenção a detalhes.',
    etiquetas: ['Processos', 'Indicadores'],
    arte: 'fiscal',
    imagem: '',
    codigo: '',
    demo: '',
  },
  {
    titulo: 'App de Receitas',
    periodo: 'Projeto em equipe na Trybe',
    descricao: 'Aplicação mobile-first com estado global em Context API e fluxo de trabalho em Kanban.',
    rotulo: 'Qualidade',
    aprendizado: 'criei e mantive testes unitários com Jest, ampliando a cobertura.',
    etiquetas: ['React', 'Context API', 'Jest', 'Kanban'],
    arte: 'receitas',
    imagem: '',
    codigo: '',
    demo: '',
    destaque: true,
  },
  {
    titulo: 'Gerente geral',
    periodo: 'CDI Informática, 2014 a 2019',
    descricao: 'Gestão de equipe, processos e atendimento.',
    rotulo: 'O que levo para o código',
    aprendizado: 'comunicação clara e investigação de problemas.',
    etiquetas: ['Liderança', 'Atendimento', 'Processos'],
    arte: 'equipe',
    imagem: '',
    codigo: '',
    demo: '',
  },
  {
    titulo: 'Estágio em compras e licitações',
    periodo: 'Embrapa Mandioca e Fruticultura, 2010 a 2012',
    descricao: 'Apoio a processos administrativos do setor de compras.',
    rotulo: 'O que levo para o código',
    aprendizado: 'organização, análise documental e conformidade.',
    etiquetas: ['Análise documental', 'Conformidade'],
    arte: 'documentos',
    imagem: '',
    codigo: '',
    demo: '',
  },
]

export const sobre = {
  paragrafos: [
    'Sou formado em Administração e passei anos gerenciando equipes e rotinas fiscais antes de migrar para a tecnologia. Em 2021 comecei a formação em Desenvolvimento Web na Trybe.',
    'Tenho prática em testes manuais (funcionais, de regressão, smoke e exploratórios) e estou dando os primeiros passos em automação com Cypress e Jest. Quero evoluir em testes de API, performance, CI/CD e IA aplicada à qualidade de software.',
  ],
  // Do mais recente para o mais antigo
  trajetoria: [
    {
      periodo: '2025 a 2028',
      titulo: 'Análise e Desenvolvimento de Sistemas',
      detalhe: 'Tecnólogo, Estácio. No 3º período.',
    },
    { periodo: '2021 a 2022', titulo: 'Desenvolvimento Web', detalhe: 'Curso livre, Trybe' },
    {
      periodo: '2007 a 2012',
      titulo: 'Administração',
      detalhe: 'Bacharelado, Centro Universitário Maria Milza (Unimam)',
    },
  ],
}

export const habilidades = [
  { grupo: 'Desenvolvimento, avançado', itens: ['JavaScript', 'React', 'Redux', 'Context API', 'HTML', 'CSS'] },
  { grupo: 'Ferramentas, intermediário', itens: ['Git', 'GitHub', 'Scrum', 'Kanban', 'Jira', 'Trello'] },
  { grupo: 'Testes manuais', itens: ['Funcionais', 'Regressão', 'Smoke', 'Exploratórios'] },
  { grupo: 'Testes automatizados, básico', itens: ['Cypress', 'Jest'] },
]

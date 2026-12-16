import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'

export default defineConfig({
  lang: 'pt-BR',
  title: 'Compondo Programas',
  description:
    'Tradução para o português de Composing Programs (3ª edição), de John DeNero.',
  base: process.env.BASE ?? '/',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  markdown: {
    math: true,
    typographer: true,
    config: (md) => {
      md.use(footnote)
    },
  },
  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Original (inglês)', link: 'https://composingprograms.com/3ed/' },
    ],
    sidebar: [
      {
        text: 'Capítulo 1: Funções',
        items: [
          { text: '1.1 Primeiros Passos', link: '/getting-started' },
          { text: '1.2 Elementos de Programação', link: '/elements-of-programming' },
          { text: '1.3 Definindo Novas Funções', link: '/defining-new-functions' },
          { text: '1.4 Projetando Funções', link: '/designing-functions' },
          { text: '1.5 Controle', link: '/control' },
          { text: '1.6 Funções de Ordem Superior', link: '/higher-order-functions' },
          { text: '1.7 Funções Recursivas', link: '/recursive-functions' },
          { text: 'Referência: Funções', link: '/functions' },
        ],
      },
      {
        text: 'Capítulo 2: Dados',
        items: [
          { text: '2.1 Introdução', link: '/data' },
          { text: '2.2 Sequências', link: '/sequences' },
          { text: '2.3 Dados Compostos', link: '/compound-data' },
          { text: '2.4 Dados Mutáveis', link: '/mutable-data' },
          { text: '2.5 Programação Orientada a Objetos', link: '/object-oriented-programming' },
          { text: '2.6 Implementando Classes e Objetos', link: '/implementing-classes-and-objects' },
          { text: '2.7 Abstração de Objetos', link: '/object-abstraction' },
          { text: '2.8 Avaliação Preguiçosa', link: '/lazy-evaluation' },
          { text: '2.9 Eficiência', link: '/efficiency' },
        ],
      },
      {
        text: 'Capítulo 3: Interpretando Programas de Computador',
        items: [
          { text: '3.1 Introdução', link: '/interpreting-computer-programs' },
          { text: '3.2 Programação Funcional', link: '/functional-programming' },
        ],
      },
      {
        text: 'Apêndices',
        items: [
          { text: 'Ordens de Crescimento', link: '/orders-of-growth' },
          { text: 'Funções e Controle em Gleam', link: '/gleam-functions-and-control' },
          { text: 'Tipos de Dados em Gleam', link: '/gleam-lists-and-data' },
          { text: 'Exemplos', link: '/examples' },
        ],
      },
    ],
    outline: {
      level: [2, 3],
      label: 'Nesta página',
    },
    docFooter: {
      prev: 'Anterior',
      next: 'Próxima',
    },
    darkModeSwitchLabel: 'Aparência',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar',
          },
          modal: {
            displayDetails: 'Mostrar lista detalhada',
            resetButtonTitle: 'Limpar busca',
            backButtonTitle: 'Voltar',
            noResultsText: 'Nenhum resultado para',
            footer: {
              selectText: 'selecionar',
              selectKeyAriaLabel: 'Enter',
              navigateText: 'navegar',
              navigateUpKeyAriaLabel: 'Seta para cima',
              navigateDownKeyAriaLabel: 'Seta para baixo',
              closeText: 'fechar',
              closeKeyAriaLabel: 'Esc',
            },
          },
        },
      },
    },
    footer: {
      message:
        'Tradução de <a href="https://composingprograms.com/3ed/">Composing Programs</a>, de John DeNero, sob <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br">CC BY-NC-SA 4.0</a>. Baseado em SICP, de Abelson e Sussman.',
    },
  },
})

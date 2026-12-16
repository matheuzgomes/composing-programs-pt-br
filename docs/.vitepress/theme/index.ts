import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import EnvDiagram from './EnvDiagram.vue'
import './custom.css'

function syncGleamTour() {
  const show = (target: Window | null) =>
    target?.postMessage({ gleamTour: 'show', anchor: location.hash.slice(1) }, '*')
  const showAll = () =>
    document
      .querySelectorAll<HTMLIFrameElement>('iframe[title="Gleam language tour reader"]')
      .forEach((frame) => show(frame.contentWindow))
  window.addEventListener('message', ({ data, source }) => {
    if (data?.gleamTour === 'ready') show(source as Window)
    if (data?.gleamTour === 'lesson') history.replaceState(history.state, '', `#${data.anchor}`)
  })
  window.addEventListener('hashchange', showAll)
  showAll()
}

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EnvDiagram', EnvDiagram)
    if (!import.meta.env.SSR) syncGleamTour()
  },
}

export default theme

import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { publicPaths, seoFor, structuredData, serializeSchema, SOCIAL_IMAGE } from './lib/seo'

export { publicPaths, seoFor, structuredData, serializeSchema, SOCIAL_IMAGE }
export function render(pathname) {
  return renderToString(createElement(StaticRouter, { location: pathname }, createElement(App)))
}

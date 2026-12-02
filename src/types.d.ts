declare module 'turndown-plugin-gfm' {
  import type TurndownService from 'turndown'
  export const gfm: TurndownService.Plugin
  export const tables: TurndownService.Plugin
  export const strikethrough: TurndownService.Plugin
  export const taskListItems: TurndownService.Plugin
}

declare module '@plantuml/core' {
  export function renderToString(lines: string[], success: (svg: string) => void, error: (message: string) => void): void
}

declare module '@plantuml/core/themes.js'
declare module '@plantuml/core/emoji.js'
declare module '@plantuml/core/openiconic.js'

declare module 'markdown-it-footnote' {
  import type { MarkdownIt } from 'markdown-it'
  export default function footnote(md: MarkdownIt): void
}

/**
 * Machine-readable renderings of the CV, for agents and parsers that do not
 * run JavaScript — to them the page itself is an empty `<div id="app">`.
 *
 * Like `cv.ts`, this module has no Vue imports. It is run at build time by the
 * `cvExports` plugin in vite.config.ts, which writes every file `exportFiles()`
 * returns next to index.html. The files are generated from `cv`, so they can
 * never drift from the page.
 */
import { cv, resolveEntries } from './cv'
import type { Lang, ResolvedEntry } from './types'

const LANGS = Object.keys(cv.ui) as Lang[]

/** Public file names, relative to the site root. */
export const exportPaths = {
  native: 'cv.json',
  resume: (lang: Lang) => `resume.${lang}.json`,
  markdown: (lang: Lang) => `cv.${lang}.md`,
  llms: 'llms.txt',
} as const

const isWork = (e: ResolvedEntry) => e.kind === 'work'

// ── Markdown ────────────────────────────────────────────────────────────────

/** The whole CV in one language, newest station first, with every detail the
 *  page shows on an expanded entry. */
export function toMarkdown(lang: Lang): string {
  const ui = cv.ui[lang]
  const out: string[] = []
  const para = (...lines: string[]) => out.push(...lines, '')

  para(`# ${cv.meta.name}`)
  para(`> ${ui.export.sourceNote} ${cv.meta.url}`)
  para(`**${ui.kicker}**`, '', ui.lead)
  para(...ui.heroFacts.map((f) => `- **${f.k}:** ${f.v}`))

  para(`## ${ui.aboutTitle}`, '', ui.about)

  para(`## ${ui.ai.title}`, '', ui.ai.body)
  para(...ui.ai.points.map((p) => `- ${p}`))

  para(`## ${ui.timelineTitle}`)
  for (const e of resolveEntries(lang)) {
    para(`### ${e.period} · ${e.role}`)
    para(`**${e.org}** — ${e.place} · _${e.kindLabel}_`)
    para(e.summary)
    if (e.bullets.length) para(...e.bullets.map((b) => `- ${b}`))
    if (e.credentials) para(e.credentials)
    if (e.tech.length) para(`${ui.export.techLabel}: ${e.tech.join(', ')}`)
  }

  para(`## ${ui.skillsTitle}`)
  para(...ui.skillGroups.map((g) => `- **${g.name}:** ${g.items.join(', ')}`))

  para(`## ${ui.languagesTitle}`)
  para(...ui.languages.map((l) => `- **${l.name}:** ${l.level}`))

  para(`## ${ui.hobbiesTitle}`)
  para(ui.hobbies.join(', '))
  para(...ui.hobbyLinks.map((l) => `- [${l.label}](${l.href})`))

  para(`## ${ui.nav.contact}`)
  para(...ui.contacts.map((c) => `- **${c.k}:** [${c.v}](${c.href})`))

  return out.join('\n').trimEnd() + '\n'
}

// ── JSON Resume (https://jsonresume.org/schema) ─────────────────────────────

/** The CV in one language in the JSON Resume schema, the format résumé
 *  parsers and job-matching tools are most likely to know. `work` holds the
 *  employments, `education` everything else; `keywords` on a work item is an
 *  extension the schema permits. */
export function toJsonResume(lang: Lang) {
  const ui = cv.ui[lang]
  const entries = resolveEntries(lang)
  const dates = (e: ResolvedEntry) => ({
    ...(e.start && { startDate: e.start }),
    ...(e.end && { endDate: e.end }),
  })
  const email = ui.contacts.find((c) => c.href.startsWith('mailto:'))

  return {
    $schema:
      'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: cv.meta.name,
      label: ui.kicker,
      ...(email && { email: email.v }),
      url: cv.meta.url,
      summary: `${ui.lead}\n\n${ui.about}`,
      profiles: ui.contacts
        .filter((c) => c.href.startsWith('http'))
        .map((c) => ({ network: c.k, url: c.href })),
    },
    work: entries.filter(isWork).map((e) => ({
      name: e.org,
      position: e.role,
      location: e.place,
      ...dates(e),
      summary: e.summary,
      highlights: e.bullets,
      keywords: e.tech,
    })),
    education: entries
      .filter((e) => !isWork(e))
      .map((e) => ({
        institution: e.org,
        area: e.role,
        studyType: e.kindLabel,
        ...dates(e),
        ...(e.credentials && { score: e.credentials }),
        courses: e.bullets,
      })),
    skills: ui.skillGroups.map((g) => ({ name: g.name, keywords: g.items })),
    languages: ui.languages.map((l) => ({ language: l.name, fluency: l.level })),
    interests: ui.hobbies.map((name) => ({ name })),
    projects: ui.hobbyLinks.map((l) => ({ name: l.label, url: l.href })),
    meta: { canonical: new URL(exportPaths.resume(lang), cv.meta.url).href },
  }
}

// ── llms.txt (https://llmstxt.org) ──────────────────────────────────────────

/** An index for language models: what this site is and where the
 *  machine-readable versions are. */
export function toLlmsTxt(): string {
  const url = (path: string) => new URL(path, cv.meta.url).href
  return [
    `# ${cv.meta.name}`,
    '',
    `> ${cv.ui.en.lead}`,
    '',
    `The page at ${cv.meta.url} is rendered with JavaScript. The files below carry the same content as static text.`,
    '',
    '## CV',
    '',
    ...LANGS.map((l) => `- [${cv.ui[l].timelineTitle} (${l}, Markdown)](${url(exportPaths.markdown(l))})`),
    ...LANGS.map((l) => `- [JSON Resume (${l})](${url(exportPaths.resume(l))}): jsonresume.org schema`),
    '',
    '## Optional',
    '',
    `- [Content model (JSON)](${url(exportPaths.native)}): the site's own data, every language in one file`,
    '',
  ].join('\n')
}

// ── Everything ──────────────────────────────────────────────────────────────

/** Every export, keyed by its public path. */
export function exportFiles(): Record<string, string> {
  const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
  const files: Record<string, string> = {
    [exportPaths.native]: json({ meta: cv.meta, entries: cv.entries, ui: cv.ui }),
    [exportPaths.llms]: toLlmsTxt(),
  }
  for (const lang of LANGS) {
    files[exportPaths.markdown(lang)] = toMarkdown(lang)
    files[exportPaths.resume(lang)] = json(toJsonResume(lang))
  }
  return files
}

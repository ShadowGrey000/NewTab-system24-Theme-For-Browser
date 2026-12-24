// Checks that both extensions are complete, consistent and free of remote code. Run: node verify.mjs
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

const root = import.meta.dirname
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n')
const exists = file => assert(fs.existsSync(path.join(root, file)), 'missing file: ' + file)
const scripts = fs.readdirSync(path.join(root, 'newtab')).filter(f => f.endsWith('.js'))

// Manifests, and every file they and the pages point to.
const page = JSON.parse(read('newtab/manifest.json')), theme = JSON.parse(read('theme/manifest.json'))
for (const m of [page, theme]) assert.equal(m.manifest_version, 3)
for (const f of [...Object.values(page.icons), page.chrome_url_overrides.newtab, page.options_page]) exists('newtab/' + f)
for (const f of Object.values(theme.theme.images ?? {})) exists('theme/' + f)
assert(read('CHANGELOG.md').includes(`## ${page.version}\n`), 'CHANGELOG.md has no entry for ' + page.version)
assert(read('README.md').includes(`-${page.version}.zip`), 'README.md names another version')
for (const html of ['newtab.html', 'options.html']) {
  for (const [, f] of read('newtab/' + html).matchAll(/(?:src|href)="([^"#]+)"/g)) exists('newtab/' + f.split('?')[0])
}
for (const [, f] of read('newtab/newtab.css').matchAll(/url\(([^)]+)\)/g)) exists('newtab/' + f)

// Scripts parse, import files that exist, and only the Discord status goes online.
for (const f of scripts) {
  const code = read('newtab/' + f)
  execFileSync(process.execPath, ['--input-type=module', '--check'], { input: code })
  for (const [, dep] of code.matchAll(/from '\.\/([^']+)'/g)) exists('newtab/' + dep)
  assert(!/\beval\(|new Function\(/.test(code), f + ' runs text as code')
  if (f !== 'presence.js') assert(!/\bfetch\(|XMLHttpRequest|WebSocket/.test(code), f + ' makes a network request')
}

// Settings: defaults are valid, broken saves are repaired, and each setting has a control.
const box = vm.createContext({})
vm.runInContext(read('newtab/flavors.js') + read('newtab/look.js'), box)
const plain = v => JSON.parse(JSON.stringify(v))
const { DEFAULTS, cleanSettings } = vm.runInContext('({ DEFAULTS, cleanSettings })', box)
const clean = plain(cleanSettings({}))
for (const k of Object.keys(DEFAULTS)) if (k !== 'panels') assert.deepEqual(clean[k], plain(DEFAULTS[k]), k)
assert.deepEqual(plain(cleanSettings({ version: 3, gap: 'x', cursor: 'toString', panels: 5, colors: null })), clean)
assert.equal(cleanSettings({ version: 3, name: 'me' }).name, 'me')
const settings = read('newtab/settings.js')
for (const k of Object.keys(DEFAULTS)) if (k !== 'version') assert(settings.includes(k), 'no control for ' + k)

// Nobody's own details ship as defaults.
for (const k of ['name', 'badges', 'discordId']) assert.equal(DEFAULTS[k], '')
assert.equal(DEFAULTS.discord, false)

console.log(`Verified system24 new tab ${page.version} and theme ${theme.version}.`)

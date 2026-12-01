/**
 * Smoke test: load the Client artifact in a stubbed browser environment and
 * validate every token pair each preset would hand to the theme service.
 *
 *   node test/smoke.js
 */
const path = require('path')
const assert = require('assert')

const CLIENT = path.join(__dirname, '..', 'client.js')
const STORAGE_KEY = 'dsh.skin.v1'

function exercise(seed) {
  const storage = new Map()
  if (seed) storage.set(STORAGE_KEY, JSON.stringify(seed))

  let definition
  const windowStub = { __ModuleLoader__: { load: (def) => (definition = def) } }
  const localStorageStub = {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, v),
  }
  const created = []
  const documentStub = {
    createElement: () => {
      const element = { setAttribute() {}, remove() {}, textContent: '' }
      created.push(element)
      return element
    },
    head: { appendChild() {} },
    body: { hasAttribute: () => false },
  }
  const navigatorStub = { language: 'zh-CN' }

  const source = require('fs').readFileSync(CLIENT, 'utf8')
  new Function('window', 'document', 'localStorage', 'navigator', source)(
    windowStub,
    documentStub,
    localStorageStub,
    navigatorStub,
  )

  assert.ok(definition, 'client.js must call window.__ModuleLoader__.load')
  assert.strictEqual(definition.id, 'dsh-skin-print-glass', 'module id must equal the package name')

  const React = { createElement: () => null, useSyncExternalStore: () => null }
  const mod = definition.factory((name) => {
    assert.strictEqual(name, 'react', 'only react may come from the module table')
    return React
  })
  assert.deepStrictEqual(mod.inject, ['slots', 'theme'], 'required services')

  const captured = { tokens: null, registrations: [], effects: [], styleText: '' }
  mod.apply({
    effect(fn, label) {
      captured.effects.push(label)
      const dispose = fn()
      assert.strictEqual(typeof dispose, 'function', `effect "${label}" must return a disposer`)
      return dispose
    },
    theme: {
      overrideTokens(source, tokens) {
        captured.tokens = { source, tokens }
        return () => {}
      },
    },
    slots: {
      inject(owner, install) {
        assert.strictEqual(owner, 'settings.general.item', 'card owner slot')
        install()
      },
      register(options, component) {
        captured.registrations.push({ options, component })
        return () => {}
      },
    },
  })

  captured.styleText = created[0] ? created[0].textContent : ''
  return captured
}

function assertLayer(tokens, label) {
  assert.ok(tokens && Object.keys(tokens).length > 0, `${label}: layer must not be empty`)
  for (const [name, pair] of Object.entries(tokens)) {
    assert.ok(name.startsWith('--'), `${label}: "${name}" must be a custom property`)
    assert.ok(
      pair && typeof pair.light === 'string' && typeof pair.dark === 'string',
      `${label}: "${name}" must map to a { light, dark } pair of strings`,
    )
    assert.ok(pair.light.length > 0 && pair.dark.length > 0, `${label}: "${name}" must not be empty`)
  }
}

const PRESETS = ['native', 'print', 'softglass']
const RADII = ['sharp', 'compact', 'standard', 'round']

// --- default state -----------------------------------------------------------
const base = exercise(null)
assert.strictEqual(base.registrations.length, 1, 'exactly one settings card')
assert.strictEqual(base.registrations[0].options.name, 'settings.general.item')
assert.strictEqual(base.registrations[0].options.id, 'dsh-skin')
assert.strictEqual(typeof base.registrations[0].component, 'function')
assert.ok(base.effects.length >= 1, 'styles + token layer effect')
assert.strictEqual(base.tokens.source, 'dsh-skin-print-glass')
assertLayer(base.tokens.tokens, 'default')

const baseTokens = base.tokens.tokens
assert.strictEqual(baseTokens['--dsw-radius-xl'].light, '0', 'default preset is square')
assert.strictEqual(baseTokens['--dsw-alias-bg-base'].light, '#f2ede3', 'default paints the paper base')
assert.strictEqual(baseTokens['--dsw-specific-bubble'].light, '#f0552b', 'user bubble is the spot orange')
assert.strictEqual(baseTokens['--dsw-shadow-lv3'].light, '7px 7px 0 #141210', 'hard offset shadow')
assert.strictEqual(baseTokens['--dsw-shadow-lv3'].light.split(/\s+/)[2], '0', 'box-shadow blur must stay 0')
assert.strictEqual(baseTokens['--dshskin-ink'].light, '#141210', 'skin ink variable is published')
assert.ok(base.styleText.includes('-webkit-text-stroke'), 'print skin rules are inlined')

// --- every preset × radius ---------------------------------------------------
for (const preset of PRESETS) {
  for (const radius of RADII) {
    const captured = exercise({ preset, accent: '', radius })
    assertLayer(captured.tokens.tokens, `${preset}/${radius}`)

    const hasPrintRules = captured.styleText.includes('-webkit-text-stroke')
    assert.strictEqual(hasPrintRules, preset === 'print', `${preset}: print rules only for the print skin`)

    const hasGlassRules = captured.styleText.includes('backdrop-filter:blur(22px)')
    assert.strictEqual(hasGlassRules, preset === 'softglass', `${preset}: glass rules only for the glass skin`)

    // A custom accent must land on the accent tokens.
    const withAccent = exercise({ preset, accent: '#ff0088', radius })
    assert.strictEqual(withAccent.tokens.tokens['--dsw-alias-state-business-primary'].light, '#ff0088')
    assert.ok(
      withAccent.tokens.tokens['--dsw-alias-button-primary-fill'].dark.startsWith('color-mix('),
      'dark accent must be a derived colour',
    )
  }
}

console.log(
  `smoke ok: ${Object.keys(baseTokens).length} tokens in the default layer · ` +
    `${PRESETS.length} presets × ${RADII.length} radii · accent derivation · skin rules`,
)

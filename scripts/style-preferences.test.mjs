import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import {
  appearanceBootstrap,
  defaultStyle,
  isSiteStyle,
  styleOptions,
} from '../lib/style-preferences.ts';

function bootstrap(values = {}, pathname = '/ISE-Domain-JJK-Alt/en', blocked = false) {
  const root = { dataset: {} };
  runInNewContext(appearanceBootstrap, {
    document: { documentElement: root },
    location: { pathname },
    localStorage: {
      getItem(key) {
        if (blocked) throw new Error('Storage blocked');
        return values[key] ?? null;
      },
    },
  });
  return root;
}

await test('defaults and invalid preferences resolve before paint', () => {
  for (const values of [{}, { 'ise-style': 'purple', 'ise-theme': 'invalid' }]) {
    const root = bootstrap(values);
    assert.equal(root.dataset.style, defaultStyle);
    assert.equal(root.dataset.theme, 'light');
  }
  assert.equal(bootstrap({}, undefined, true).dataset.style, defaultStyle);
  assert.equal(isSiteStyle('constructor'), false);
  assert.equal(isSiteStyle(null), false);
});

await test('all ten appearances initialize independently in both locales', () => {
  for (const { id } of styleOptions) {
    assert.equal(isSiteStyle(id), true);
    for (const mode of ['light', 'dark']) {
      for (const locale of ['en', 'fa']) {
        const root = bootstrap(
          { 'ise-style': id, 'ise-theme': mode },
          `/ISE-Domain-JJK-Alt/${locale}/careers`,
        );
        assert.equal(root.dataset.style, id);
        assert.equal(root.dataset.theme, mode);
        assert.equal(root.lang, locale);
        assert.equal(root.dir, locale === 'fa' ? 'rtl' : 'ltr');
      }
    }
  }
});

function luminance(hex) {
  const rgb = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const linear = rgb.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

await test('all palettes keep text, status colors, buttons and focus readable', async () => {
  const css = await readFile(new URL('../app/themes.css', import.meta.url), 'utf8');
  let palettes = 0;
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const values = Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/g)].map((m) => [m[1], m[2]]));
    if (!values.background) continue;
    palettes++;
    for (const foreground of ['foreground', 'muted', 'accent', 'editorial-accent', 'success', 'warning', 'destructive', 'info']) {
      for (const surface of ['background', 'surface', 'surface-raised']) {
        assert.ok(contrast(values[foreground], values[surface]) >= 4.5, `${selector}: ${foreground} on ${surface}`);
      }
    }
    for (const fill of ['accent', 'accent-strong']) {
      assert.ok(contrast(values['button-ink'], values[fill]) >= 4.5, `${selector}: button on ${fill}`);
    }
    for (const surface of ['background', 'surface', 'surface-raised']) {
      assert.ok(contrast(values['control-border'], values[surface]) >= 3, `${selector}: control on ${surface}`);
    }
  }
  assert.equal(palettes, 10);
});

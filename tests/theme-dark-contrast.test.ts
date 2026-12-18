/**
 * Contraste WCAG 2.2 AA dos tokens do tema escuro (e do claro, como regressão).
 * Sem dependência: roda com o `node --test` do Node (TypeScript nativo) e calcula
 * a luminância relativa direto das cores da paleta.
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { palette as dark } from '../src/theme/palette/dark.ts';
import { palette as light } from '../src/theme/palette/light.ts';

type Rgb = [number, number, number];

const AA_TEXT = 4.5; // WCAG 1.4.3, texto normal
const AA_UI = 3; // WCAG 1.4.11, indicador de foco e componentes de interface

function parseHex(color: string): Rgb {
  const hex = color.replace('#', '');
  assert.match(hex, /^[0-9a-f]{6}$/i, `cor hexadecimal esperada, recebido ${color}`);
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

const toHex = (rgb: Rgb) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;

function luminance(color: string) {
  const [r, g, b] = parseHex(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: string, background: string) {
  const [a, b] = [luminance(foreground), luminance(background)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** Cor `foreground` com opacidade `opacity` composta sobre `background` (camadas de estado do MUI). */
function over(foreground: string, background: string, opacity: number) {
  const fg = parseHex(foreground);
  const bg = parseHex(background);
  return toHex(fg.map((channel, i) => channel * opacity + bg[i] * (1 - opacity)) as Rgb);
}

const hex = (value: unknown) => {
  assert.equal(typeof value, 'string');
  return value as string;
};

function tokens(palette: typeof dark) {
  const primary = palette!.primary as Record<string, string>;
  const background = palette!.background as Record<string, string>;
  const info = palette!.info as Record<string, string>;
  return {
    main: hex(primary.main),
    light: hex(primary.light),
    dark: hex(primary.dark),
    contrastText: hex(primary.contrastText),
    paper: hex(background.paper),
    page: hex(background.default),
    infoText: hex(info.dark),
    infoSurface: hex(info.light)
  };
}

function check(label: string, foreground: string, background: string, minimum: number) {
  const ratio = contrast(foreground, background);
  assert.ok(
    ratio >= minimum,
    `${label}: ${foreground} sobre ${background} tem contraste ${ratio.toFixed(2)}:1, mínimo ${minimum}:1`
  );
}

describe('cálculo de contraste', () => {
  it('bate com os valores de referência do WCAG', () => {
    assert.equal(contrast('#000000', '#FFFFFF').toFixed(2), '21.00');
    assert.equal(contrast('#777777', '#FFFFFF').toFixed(2), '4.48');
    assert.equal(contrast('#767676', '#FFFFFF').toFixed(2), '4.54');
  });
});

for (const [name, palette] of [
  ['tema escuro', dark],
  ['tema claro', light]
] as const) {
  describe(`${name}: cor primária`, () => {
    const t = tokens(palette);

    it('texto, ícone e borda primários (Button text/outlined, Link, Tab selecionada, Chip outlined) sobre o fundo', () => {
      check('primary.main no papel', t.main, t.paper, AA_TEXT);
      check('primary.main na página', t.main, t.page, AA_TEXT);
    });

    it('primary.main em estados de hover (camada de 4% e 8% de primary.main)', () => {
      for (const opacity of [0.04, 0.08]) {
        check(
          `primary.main sobre ${Math.round(opacity * 100)}% de primary.main`,
          t.main,
          over(t.main, t.paper, opacity),
          AA_TEXT
        );
      }
    });

    it('texto sobre o fundo primário preenchido (Button/Chip contained)', () => {
      check('contrastText sobre primary.main', t.contrastText, t.main, AA_TEXT);
    });

    it('texto sobre o fundo primário no hover do botão preenchido', () => {
      check('contrastText sobre primary.dark', t.contrastText, t.dark, AA_TEXT);
    });

    it('anel de foco (outline em primary.main) sobre o fundo', () => {
      check('primary.main no papel', t.main, t.paper, AA_UI);
      check('primary.main na página', t.main, t.page, AA_UI);
    });
  });
}

describe('tema escuro: demais usos da primária no kit', () => {
  const t = tokens(dark);

  it('primary.light (Disclosure, StatusGlyph) sobre o papel', () => {
    check('primary.light no papel', t.light, t.paper, AA_TEXT);
  });

  it('primary.main sobre a seleção de 12% (Autocomplete, opção selecionada)', () => {
    check('primary.main sobre 12% de primary.main', t.main, over(t.main, t.paper, 0.12), AA_TEXT);
  });

  it('Alert info preenchido (info.dark sobre info.light)', () => {
    check('Alert info', t.infoText, t.infoSurface, AA_TEXT);
  });
});

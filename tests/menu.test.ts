/**
 * Monta o `Menu` no jsdom e confere o CSS aplicado:
 * - `drawerWidthMain` é usado pela aplicação para afastar o conteúdo, então tem que informar a
 *   largura que o papel da gaveta realmente ocupa;
 * - os itens (inclusive o cabeçalho de submenu e o de sair) seguem a mesma medida.
 */
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { JSDOM } from 'jsdom';
import './support/load-src.ts';

const { window } = new JSDOM('<!doctype html><html><body></body></html>');
// Precisa estar pronto antes de importar React DOM e Emotion, que detectam o DOM ao carregar.
for (const key of ['window', 'document', 'navigator', 'Node', 'Element', 'HTMLElement', 'getComputedStyle']) {
  Object.defineProperty(globalThis, key, { configurable: true, value: window[key as keyof typeof window] });
}
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const { act, createElement } = await import('react');
const { createRoot } = await import('react-dom/client');
const { default: Menu } = await import('../src/components/UI/organisms/Menu/Menu.component.tsx');
const { Provider } = await import('../src/theme/Provider.tsx');
const { initializeTheme } = await import('../src/theme/initializeTheme.ts');

const theme = initializeTheme();

after(() => window.close());

const items = [
  { title: 'Pedidos', href: '/pedidos', active: true },
  { title: 'Perfil', href: '/perfil' },
  { title: 'Integrações', href: '/integracoes', submenu: [{ title: 'Canais', href: '/canais' }] }
];

async function mountMenu(defaultOpen: boolean) {
  const widths: number[] = [];
  const container = document.body.appendChild(document.createElement('div'));
  const root = createRoot(container);
  await act(async () => {
    root.render(
      // Sem o CssBaseline: a largura não pode depender do reset de CSS da aplicação.
      createElement(Provider, {
        theme,
        cssBaseline: false,
        children: createElement(Menu, {
          defaultOpen,
          items,
          onClickLogout: () => {},
          drawerWidthMain: (width) => widths.push(width)
        })
      })
    );
  });

  const find = <T extends Element>(selector: string) => {
    const element = container.querySelector<T>(selector);
    assert.ok(element, `${selector} não encontrado`);
    return element;
  };

  return {
    reported: () => widths.at(-1),
    paper: () => window.getComputedStyle(find('.MuiDrawer-paper')),
    buttons: () => [...container.querySelectorAll('.MuiListItemButton-root')],
    toggle: () => act(async () => find<HTMLButtonElement>('button[aria-expanded]').click()),
    unmount: async () => {
      await act(async () => root.unmount());
      container.remove();
    }
  };
}

function assertReportsPaperWidth(menu: Awaited<ReturnType<typeof mountMenu>>) {
  const { width, boxSizing } = menu.paper();
  assert.equal(`${menu.reported()}px`, width);
  // Só com `border-box` o padding e a borda ficam dentro de `width`, que vira a largura na tela.
  assert.equal(boxSizing, 'border-box');
}

describe('Menu: drawerWidthMain informa a largura ocupada pela gaveta', () => {
  for (const [state, defaultOpen] of [
    ['expandido', true],
    ['recolhido', false]
  ] as const) {
    it(`menu ${state}, antes e depois de alternar`, async () => {
      const menu = await mountMenu(defaultOpen);
      assertReportsPaperWidth(menu);
      const before = menu.reported();

      await menu.toggle();
      assert.notEqual(menu.reported(), before);
      assertReportsPaperWidth(menu);

      await menu.unmount();
    });
  }
});

describe('Menu: proporção dos itens', () => {
  for (const [state, defaultOpen] of [
    ['expandido', true],
    ['recolhido', false]
  ] as const) {
    it(`menu ${state}: itens de 40 px e ativo com o fundo de seleção do tema`, async () => {
      const menu = await mountMenu(defaultOpen);
      const buttons = menu.buttons();
      // Dois itens simples, o cabeçalho do submenu e o de sair.
      assert.equal(buttons.length, items.length + 1);

      for (const button of buttons) {
        const style = window.getComputedStyle(button);
        assert.equal(style.minHeight, '40px', button.textContent ?? '');
        if (!defaultOpen) assert.deepEqual([style.width, style.height], ['40px', '40px']);
      }

      const [active, ...others] = buttons.map((button) => window.getComputedStyle(button).backgroundColor);
      assert.equal(active, theme.palette.action.selected);
      for (const background of others) assert.notEqual(background, theme.palette.action.selected);

      await menu.unmount();
    });
  }
});

/**
 * Ensina o `node --test` a importar os componentes de `src/`: resolve o alias `@/` e os imports
 * sem extensão, transpila `.ts`/`.tsx` com o TypeScript do projeto e ignora os `.css`.
 * Importe antes de carregar qualquer componente, com `await import(...)`.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const src = new URL('../../src/', import.meta.url);

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

/** `./Menu.styled` → `./Menu.styled.ts`; `../atoms` → `../atoms/index.ts`. */
function findSource(url: URL) {
  const path = fileURLToPath(url);
  return ['', '.ts', '.tsx', '/index.ts', '/index.tsx'].map((suffix) => path + suffix).find(isFile);
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    const fromSrc = context.parentURL?.startsWith(src.href);
    if (specifier.startsWith('@/') || (fromSrc && specifier.startsWith('.'))) {
      const url = specifier.startsWith('@/')
        ? new URL(specifier.slice(2), src)
        : new URL(specifier, context.parentURL);
      const file = findSource(url);
      if (file) return { url: pathToFileURL(file).href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    if (!url.startsWith(src.href) || !/\.tsx?$/.test(url)) return nextLoad(url, context);

    const fileName = fileURLToPath(url);
    const { outputText } = ts.transpileModule(readFileSync(fileName, 'utf8'), {
      fileName,
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ESNext
      }
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  }
});

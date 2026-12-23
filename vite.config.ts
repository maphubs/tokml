import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    ignorePatterns: ['dist/**', 'coverage/**', 'test/data/**', 'LICENSE.md'],
    singleQuote: true,
    trailingComma: 'es5',
  },
  lint: {
    ignorePatterns: ['dist/**', 'coverage/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  pack: {
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    deps: {
      alwaysBundle: ['@sindresorhus/is'],
    },
    dts: {
      generator: 'tsgo',
    },
    clean: true,
  },
  test: {
    include: ['test/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      reporter: ['text', 'lcov'],
    },
  },
});

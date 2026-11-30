// For ESLint's type-aware rules, which read .ts files with plain TypeScript; vue-tsc (npm run typecheck) checks the
// components themselves and ignores this.
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent;
  export default component;
}

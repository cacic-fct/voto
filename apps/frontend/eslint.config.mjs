import nx from '@nx/eslint-plugin';
import baseConfig from '../../eslint.config.mjs';

const templateConventions = {
  rules: {
    'class-and-style-bindings': {
      meta: {
        schema: [],
        messages: { useBinding: 'Use a {{binding}} binding.' },
      },
      create(context) {
        return {
          'BoundAttribute[name="ngClass"], TextAttribute[name="ngClass"]'(
            node,
          ) {
            context.report({
              node,
              messageId: 'useBinding',
              data: { binding: 'class' },
            });
          },
          'BoundAttribute[name="ngStyle"], TextAttribute[name="ngStyle"]'(
            node,
          ) {
            context.report({
              node,
              messageId: 'useBinding',
              data: { binding: 'style' },
            });
          },
        };
      },
    },
    'optimized-static-images': {
      meta: {
        schema: [],
        messages: {
          useNgSrc: 'Use ngSrc from NgOptimizedImage for static images.',
        },
      },
      create(context) {
        return {
          'Element[name="img"] > TextAttribute[name="src"]'(node) {
            if (node.value && !/^(?:data|blob):/i.test(node.value)) {
              context.report({ node, messageId: 'useNgSrc' });
            }
          },
        };
      },
    },
  },
};

export default [
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  ...baseConfig,
  {
    files: ['**/*.ts'],
    rules: {
      '@angular-eslint/prefer-standalone': [
        'error',
        { allowExplicitStandalone: false },
      ],
      '@angular-eslint/prefer-signals': [
        'error',
        { preferQuerySignals: false, preferReadonlySignalProperties: false },
      ],
      '@angular-eslint/prefer-output-emitter-ref': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@angular/core',
              importNames: ['NgModule'],
              message: 'Use standalone Angular declarations.',
            },
          ],
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/app.routes.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'Property[key.name="component"], Property[key.value="component"]',
          message: 'Load routed components with loadComponent.',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    plugins: { 'voto-template': templateConventions },
    rules: {
      'voto-template/class-and-style-bindings': 'error',
      'voto-template/optimized-static-images': 'error',
    },
  },
];

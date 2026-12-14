import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'URadio',
      slug: 'radio',
      siteId: 'kit',
      sitePath: 'components/radio',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'StatesDemo', 'SizesDemo', 'VariantsDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});

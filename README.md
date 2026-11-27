# URadio Radio

English | [简体中文](https://github.com/UiloOrg/kit-radio/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

A single radio option.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-radio](https://github.com/UiloOrg/kit-radio)
- Documentation：[uilo.dev/components/radio](https://uilo.dev/components/radio)

## Install

```bash
pnpm add @uilo/kit-radio
```

## Usage

```ts
import { URadio } from '@uilo/kit-radio';
```

## Examples

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <div class="radio-demo">
    <URadio v-model="value" value="a" label="Option A" />
    <URadio v-model="value" value="b" label="Option B" />
  </div>
</template>

<style scoped>
.radio-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}
</style>
```

## API

### Props

| Prop          | Type                          | Default | Description           |
| ------------- | ----------------------------- | ------- | --------------------- |
| `modelValue?` | `string \| number \| boolean` | `—`     | Current value.        |
| `value`       | `string \| number \| boolean` | `—`     | Value of this option. |
| `label?`      | `string`                      | `—`     | Visible label.        |
| `name?`       | `string`                      | `—`     | Native name.          |
| `disabled?`   | `boolean`                     | `false` | Whether disabled.     |
| `id?`         | `string`                      | `—`     | Native id.            |

### Events

| Event               | Payload                                | Description                      |
| ------------------- | -------------------------------------- | -------------------------------- |
| `update:modelValue` | `[value: string \| number \| boolean]` | Emitted when selected.           |
| `change`            | `[value: string \| number \| boolean]` | Emitted after selection changes. |

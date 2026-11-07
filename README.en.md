# URadio Radio

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

A single radio option.

- Category：Form
- Since：0.1.0
- Docs：[radio](../../../docs/en/components/radio.md)

## Install

```bash
pnpm add @uilo/kit-radio
```

Import styles：

```ts
import '@uilo/kit-radio/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <URadio v-model="value" value="a" label="Option A" />
  <URadio v-model="value" value="b" label="Option B" />
</template>
```

## API

### Props

| Prop          | Type      | Default | Description       |
| ------------- | --------- | ------- | ----------------- |
| `modelValue?` | `string   | number  | boolean`          | `—` | Current value.        |
| `value`       | `string   | number  | boolean`          | `—` | Value of this option. |
| `label?`      | `string`  | `—`     | Visible label.    |
| `name?`       | `string`  | `—`     | Native name.      |
| `disabled?`   | `boolean` | `false` | Whether disabled. |
| `id?`         | `string`  | `—`     | Native id.        |

### Events

| Event               | Payload         | Description |
| ------------------- | --------------- | ----------- |
| `update:modelValue` | `[value: string | number      | boolean]` | Emitted when selected.           |
| `change`            | `[value: string | number      | boolean]` | Emitted after selection changes. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage

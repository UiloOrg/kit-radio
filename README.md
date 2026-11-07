# URadio 单选框

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

单个单选项。

- 分类：表单
- 起始版本：0.1.0
- 文档：[radio](../../../docs/components/radio.md)

## 安装

```bash
pnpm add @uilo/kit-radio
```

按需引入样式：

```ts
import '@uilo/kit-radio/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <URadio v-model="value" value="a" label="选项 A" />
  <URadio v-model="value" value="b" label="选项 B" />
</template>
```

## API

### 属性

| 属性          | 类型      | 默认值  | 说明        |
| ------------- | --------- | ------- | ----------- |
| `modelValue?` | `string   | number  | boolean`    | `—` | 当前选中值。 |
| `value`       | `string   | number  | boolean`    | `—` | 本项的值。   |
| `label?`      | `string`  | `—`     | 可见标签。  |
| `name?`       | `string`  | `—`     | 原生 name。 |
| `disabled?`   | `boolean` | `false` | 是否禁用。  |
| `id?`         | `string`  | `—`     | 原生 id。   |

### 事件

| 事件                | 参数            | 说明   |
| ------------------- | --------------- | ------ |
| `update:modelValue` | `[value: string | number | boolean]` | 选中值变化。       |
| `change`            | `[value: string | number | boolean]` | 选中值变化后触发。 |

## 示例

- `BasicDemo.vue`：基础用法

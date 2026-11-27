# URadio 单选框

[English](https://github.com/UiloOrg/kit-radio/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

单个单选项。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-radio](https://github.com/UiloOrg/kit-radio)
- 文档：[uilo.dev/zh-CN/components/radio](https://uilo.dev/zh-CN/components/radio)

## 安装

```bash
pnpm add @uilo/kit-radio
```

## 使用

```ts
import { URadio } from '@uilo/kit-radio';
```

## 示例

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <div class="radio-demo">
    <URadio v-model="value" value="a" label="选项 A" />
    <URadio v-model="value" value="b" label="选项 B" />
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

### 属性

| 属性          | 类型                          | 默认值  | 说明         |
| ------------- | ----------------------------- | ------- | ------------ |
| `modelValue?` | `string \| number \| boolean` | `—`     | 当前选中值。 |
| `value`       | `string \| number \| boolean` | `—`     | 本项的值。   |
| `label?`      | `string`                      | `—`     | 可见标签。   |
| `name?`       | `string`                      | `—`     | 原生 name。  |
| `disabled?`   | `boolean`                     | `false` | 是否禁用。   |
| `id?`         | `string`                      | `—`     | 原生 id。    |

### 事件

| 事件                | 参数                                   | 说明               |
| ------------------- | -------------------------------------- | ------------------ |
| `update:modelValue` | `[value: string \| number \| boolean]` | 选中值变化。       |
| `change`            | `[value: string \| number \| boolean]` | 选中值变化后触发。 |

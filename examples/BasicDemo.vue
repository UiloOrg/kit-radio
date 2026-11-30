<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('standard');
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <div class="demo-row">
        <URadio
          id="radio-standard"
          v-model="value"
          name="plan"
          value="standard"
          label="标准版"
          required
          @change="message = `已选择：${$event}`"
        />
        <URadio
          v-model="value"
          name="plan"
          value="pro"
          label="专业版"
          @change="message = `已选择：${$event}`"
        />
      </div>
      <p class="demo-value">当前值：{{ value }}；{{ message || '尚未触发 change' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义标签</h3>
      <URadio v-model="value" value="team" aria-label="团队版">
        团队版<span class="demo-hint">（支持协作）</span>
      </URadio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控初始选中</h3>
      <URadio default-checked value="default" label="使用 defaultChecked 预先选中" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-value,
.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>

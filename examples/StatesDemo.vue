<script setup lang="ts">
import { URadio } from '@uilo/kit-radio';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">已选中</h3>
      <URadio :model-value="'checked'" value="checked" label="已选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <div class="demo-row">
        <URadio :model-value="'checked'" value="checked" disabled label="禁用已选中" />
        <URadio :model-value="'checked'" value="other" disabled label="禁用未选中" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <div class="demo-row">
        <URadio :model-value="'readonly'" value="readonly" readonly label="只读已选中" />
        <URadio :model-value="'readonly'" value="other" readonly label="只读未选中" />
      </div>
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
</style>

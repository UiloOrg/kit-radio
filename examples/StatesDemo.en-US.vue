<script setup lang="ts">
import { URadio } from '@uilo/kit-radio';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Checked</h3>
      <URadio :model-value="'checked'" value="checked" label="Checked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <div class="demo-row">
        <URadio :model-value="'checked'" value="checked" disabled label="Disabled checked" />
        <URadio :model-value="'checked'" value="other" disabled label="Disabled unchecked" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <div class="demo-row">
        <URadio :model-value="'readonly'" value="readonly" readonly label="Readonly checked" />
        <URadio :model-value="'readonly'" value="other" readonly label="Readonly unchecked" />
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

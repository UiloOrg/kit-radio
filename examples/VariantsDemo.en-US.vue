<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const defaultValue = ref('a');
const buttonValue = ref('a');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Default style</h3>
      <div class="demo-row">
        <URadio v-model="defaultValue" value="a" label="Option A" />
        <URadio v-model="defaultValue" value="b" label="Option B" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Button style</h3>
      <div class="demo-row">
        <URadio v-model="buttonValue" variant="button" value="a" label="Option A" />
        <URadio v-model="buttonValue" variant="button" value="b" label="Option B" />
        <URadio variant="button" :model-value="'c'" value="c" disabled label="Disabled" />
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
  gap: var(--uilo-space-2);
}
</style>

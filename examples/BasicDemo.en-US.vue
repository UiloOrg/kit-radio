<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('standard');
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic usage</h3>
      <div class="demo-row">
        <URadio
          id="radio-standard"
          v-model="value"
          name="plan"
          value="standard"
          label="Standard"
          required
          @change="message = `Selected: ${$event}`"
        />
        <URadio
          v-model="value"
          name="plan"
          value="pro"
          label="Pro"
          @change="message = `Selected: ${$event}`"
        />
      </div>
      <p class="demo-value">Current value: {{ value }}; {{ message || 'change not fired yet' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom label</h3>
      <URadio v-model="value" value="team" aria-label="Team plan">
        Team<span class="demo-hint"> (with collaboration)</span>
      </URadio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled initial selection</h3>
      <URadio default-checked value="default" label="Preselected with defaultChecked" />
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

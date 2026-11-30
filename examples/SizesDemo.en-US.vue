<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('md');
</script>

<template>
  <div class="demo-row">
    <URadio v-model="value" size="sm" value="sm" label="Small" />
    <URadio v-model="value" size="md" value="md" label="Default" />
    <URadio v-model="value" size="lg" value="lg" label="Large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}
</style>

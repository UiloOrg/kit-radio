<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('md');
</script>

<template>
  <div class="demo-row">
    <URadio v-model="value" size="sm" value="sm" label="小尺寸" />
    <URadio v-model="value" size="md" value="md" label="默认尺寸" />
    <URadio v-model="value" size="lg" value="lg" label="大尺寸" />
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

<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <div class="radio-demo">
    <URadio v-model="value" value="a" label="Option A" />
    <URadio v-model="value" value="b" label="Option B" />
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

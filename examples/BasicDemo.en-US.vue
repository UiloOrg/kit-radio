<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <URadio v-model="value" value="a" label="Option A" />
  <URadio v-model="value" value="b" label="Option B" />
</template>

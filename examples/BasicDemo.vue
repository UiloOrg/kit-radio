<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
</script>

<template>
  <URadio v-model="value" value="a" label="选项 A" />
  <URadio v-model="value" value="b" label="选项 B" />
</template>

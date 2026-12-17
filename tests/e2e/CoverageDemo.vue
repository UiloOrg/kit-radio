<script setup lang="ts">
import { ref } from 'vue';

import { URadio } from '@uilo/kit-radio';

const value = ref('a');
const plainChanges = ref(0);
const readonlyChanges = ref(0);
</script>

<template>
  <section id="coverage-radio">
    <section id="coverage-radio-uncontrolled">
      <URadio
        id="coverage-radio-plain"
        value="plain"
        label="非受控未选中"
        @change="plainChanges += 1"
      />
    </section>
    <section id="coverage-radio-controlled">
      <URadio id="coverage-radio-a" v-model="value" name="coverage-plan" value="a" label="受控 A" />
      <URadio id="coverage-radio-b" v-model="value" name="coverage-plan" value="b" label="受控 B" />
      <URadio
        id="coverage-radio-readonly"
        :model-value="value"
        name="coverage-readonly"
        value="readonly"
        readonly
        label="只读受控"
        @change="readonlyChanges += 1"
      />
    </section>
    <p id="coverage-radio-log">
      受控={{ value }}｜非受控变化={{ plainChanges }}｜只读变化={{ readonlyChanges }}
    </p>
  </section>
</template>

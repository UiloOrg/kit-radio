<script setup lang="ts">
import { computed } from 'vue';

import type { Emits, Props } from './radio.types';

const props = withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false,
});
const emit = defineEmits<Emits>();

const checked = computed(() => props.modelValue === props.value);

const onChange = (): void => {
  emit('update:modelValue', props.value);
  emit('change', props.value);
};
</script>

<template>
  <label class="u-radio" :class="{ 'is-disabled': disabled, 'is-checked': checked }">
    <input
      :id="id"
      class="u-radio__input"
      type="radio"
      :name="name"
      :value="String(value)"
      :checked="checked"
      :disabled="disabled"
      @change="onChange"
    />
    <span class="u-radio__dot" aria-hidden="true" />
    <span v-if="label || $slots.default" class="u-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.u-radio {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
}

.u-radio.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-radio__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.u-radio__dot {
  display: inline-flex;
  width: 16px;
  height: 16px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
}

.u-radio.is-checked .u-radio__dot {
  border-color: var(--uilo-color-action-primary);
  box-shadow: inset 0 0 0 4px var(--uilo-color-action-primary);
}

.u-radio__input:focus-visible + .u-radio__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>

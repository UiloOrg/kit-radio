<script lang="ts">
/** 单选框属性。 */
export interface Props {
  /** 当前选中值。 */
  modelValue?: string | number | boolean;
  /** 本项的值。 */
  value: string | number | boolean;
  /**
   * 可见标签。
   * @en Visible label.
   */
  label?: string;
  /** 原生 name。 */
  name?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /** 原生 id。 */
  id?: string;
}

/** 单选框事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: string | number | boolean];
  /** 选中值变化后触发。 */
  change: [value: string | number | boolean];
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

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
  box-shadow: var(--uilo-shadow-inset-ring);
}

.u-radio__input:focus-visible + .u-radio__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>

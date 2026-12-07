<script lang="ts">
/**
 * 单选框值。
 * @en Radio value.
 */
export type RadioValue = string | number | boolean;

/** 单选框属性。 */
export interface Props {
  /**
   * 当前选中值；传入时受控。
   * @en Current selected value; controlled when provided.
   */
  modelValue?: RadioValue;
  /**
   * 非受控时的初始选中状态。
   * @default false
   * @en Initial checked state when uncontrolled.
   */
  defaultChecked?: boolean;
  /**
   * 本项的值。
   * @en Value of this option.
   */
  value: RadioValue;
  /**
   * 可见标签。
   * @en Visible label.
   */
  label?: string;
  /**
   * 原生 name。
   * @en Native name.
   */
  name?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读；可聚焦但不可更改。
   * @default false
   */
  readonly?: boolean;
  /**
   * 原生 required。
   * @default false
   */
  required?: boolean;
  /**
   * 原生 id。
   * @en Native id.
   */
  id?: string;
  /**
   * 无可见标签时的屏幕阅读器名称。
   * @en Accessible name for screen readers when there is no visible label.
   */
  ariaLabel?: string;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 外观；按钮样式适合紧凑的互斥选择。
   * @default 'default'
   * @en Appearance; the button style suits compact exclusive choices.
   */
  variant?: 'default' | 'button';
}

/** 单选框事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: RadioValue];
  /** 选中值变化后触发。 */
  change: [value: RadioValue];
}

/** 单选框插槽。 */
export interface Slots {
  /** 自定义标签内容。 */
  default: () => unknown;
}

/** 单选框实例。 */
export interface Expose {
  /**
   * 根元素。
   * @en Root element.
   */
  root: HTMLElement | null;
  /**
   * 原生输入元素。
   * @en Native input element.
   */
  input: HTMLInputElement | null;
  /**
   * 聚焦。
   * @en Focus the input.
   */
  focus: () => void;
  /**
   * 失焦。
   * @en Blur the input.
   */
  blur: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultChecked: false,
  label: '',
  disabled: false,
  readonly: false,
  required: false,
  ariaLabel: '',
  size: 'md',
  variant: 'default',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('URadio', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'URadio');
defineSlots<Slots>();

const root = ref<HTMLElement>();
const input = ref<HTMLInputElement>();
const innerChecked = ref(props.defaultChecked);
const checked = computed(() =>
  props.modelValue === undefined ? innerChecked.value : props.modelValue === props.value,
);

const onChange = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  if (props.readonly) {
    target.checked = checked.value;
    return;
  }
  if (props.modelValue === undefined) innerChecked.value = true;
  emit('update:modelValue', props.value);
  emit('change', props.value);
};

const focus = (): void => input.value?.focus();
const blur = (): void => input.value?.blur();

defineExpose({ root, input, focus, blur });
</script>

<template>
  <label
    ref="root"
    class="u-radio"
    :class="[
      `u-radio--${resolvedSize}`,
      `u-radio--${variant}`,
      { 'is-disabled': disabled, 'is-readonly': readonly, 'is-checked': checked },
    ]"
  >
    <input
      :id="id"
      ref="input"
      class="u-radio__input"
      type="radio"
      :name="name"
      :value="String(value)"
      :checked="checked"
      :disabled="disabled"
      :required="required"
      :aria-label="ariaLabel || undefined"
      :aria-readonly="readonly ? 'true' : undefined"
      @change="onChange"
    />
    <span v-if="variant === 'default'" class="u-radio__dot" aria-hidden="true" />
    <span v-if="label || $slots.default" class="u-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.u-radio {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
  cursor: pointer;
}

.u-radio.is-disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-radio.is-readonly {
  cursor: default;
}

.u-radio--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.u-radio--sm .u-radio__dot {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-radio--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  font-size: var(--uilo-font-size-14);
}

.u-radio--lg .u-radio__dot {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-radio__input {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  clip-path: inset(50%);
}

.u-radio__dot {
  --radio-accent: var(--uilo-color-action-primary);
  --radio-ring: inset 0 0 0 var(--uilo-size-4) var(--radio-accent);

  display: inline-flex;
  flex-shrink: 0;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-radio__input:focus-visible + .u-radio__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-radio:where(:not(.is-disabled, .is-readonly)):hover .u-radio__dot {
  border-color: var(--uilo-color-border-strong);
}

.u-radio:where(:not(.is-disabled, .is-readonly)):active .u-radio__dot {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio.is-checked .u-radio__dot {
  border-color: var(--radio-accent);
  box-shadow: var(--radio-ring);
}

.u-radio:where(.is-checked):where(:not(.is-disabled, .is-readonly)):hover .u-radio__dot {
  --radio-accent: var(--uilo-color-action-primary-hover);

  border-color: var(--radio-accent);
}

.u-radio:where(.is-checked):where(:not(.is-disabled, .is-readonly)):active .u-radio__dot {
  --radio-accent: var(--uilo-color-action-primary-pressed);

  background: var(--uilo-color-bg-surface);
}

.u-radio.is-disabled .u-radio__dot {
  --radio-accent: var(--uilo-color-text-muted);

  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
}

.u-radio--button {
  justify-content: center;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  font-weight: var(--uilo-font-weight-medium);
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-radio--button:where(:not(.is-disabled, .is-readonly)):hover {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio--button:where(:not(.is-disabled, .is-readonly)):active {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio--button.is-checked {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-radio--button:where(.is-checked):where(:not(.is-disabled, .is-readonly)):hover {
  border-color: var(--uilo-color-action-primary-hover);
  background: var(--uilo-color-action-primary-hover);
}

.u-radio--button:where(.is-checked):where(:not(.is-disabled, .is-readonly)):active {
  border-color: var(--uilo-color-action-primary-pressed);
  background: var(--uilo-color-action-primary-pressed);
}

.u-radio--button.is-disabled {
  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
}

.u-radio--button:has(.u-radio__input:focus-visible) {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>

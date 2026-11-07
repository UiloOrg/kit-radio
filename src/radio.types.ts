/** 单选框属性。 */
export interface Props {
  /** 当前选中值。 */
  modelValue?: string | number | boolean;
  /** 本项的值。 */
  value: string | number | boolean;
  /** 可见标签。 */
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

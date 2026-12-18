import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { URadio } from '../src';
import URadioComponent from '../src/URadio.vue';

describe('URadio', () => {
  it('受控选中态跟随 modelValue', () => {
    const checked = mount(URadio, { props: { modelValue: 'a', value: 'a', label: 'A' } });
    expect(checked.classes()).toContain('is-checked');
    expect(checked.find('input').element.checked).toBe(true);

    const unchecked = mount(URadio, { props: { modelValue: 'a', value: 'b', label: 'B' } });
    expect(unchecked.classes()).not.toContain('is-checked');
  });

  it('非受控 defaultChecked 与 change 事件', async () => {
    const wrapper = mount(URadio, { props: { defaultChecked: false, value: 'b', label: 'B' } });
    expect(wrapper.find('input').element.checked).toBe(false);

    await wrapper.find('input').setValue(true);
    expect(wrapper.classes()).toContain('is-checked');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['b']);
  });

  it('只读时不回传且恢复选中态', async () => {
    const wrapper = mount(URadio, {
      props: { modelValue: 'a', value: 'a', readonly: true, label: 'A' },
    });
    const input = wrapper.find('input');
    input.element.checked = false;
    await input.trigger('change');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
    expect(wrapper.find('input').element.checked).toBe(true);
  });

  it('尺寸、外观与原生属性', () => {
    const wrapper = mount(URadio, {
      props: {
        defaultChecked: true,
        value: 'yes',
        label: '同意',
        id: 'agree',
        name: 'agreement',
        required: true,
        ariaLabel: '同意协议',
        size: 'lg',
        variant: 'button',
      },
    });
    expect(wrapper.classes()).toContain('u-radio--lg');
    expect(wrapper.classes()).toContain('u-radio--button');
    expect(wrapper.find('.u-radio__dot').exists()).toBe(false);

    const input = wrapper.find('input');
    expect(input.attributes('id')).toBe('agree');
    expect(input.attributes('name')).toBe('agreement');
    expect(input.attributes('value')).toBe('yes');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('aria-label')).toBe('同意协议');
    expect(input.attributes('aria-readonly')).toBeUndefined();
  });

  it('禁用状态', () => {
    const wrapper = mount(URadio, {
      props: { modelValue: 'a', value: 'a', disabled: true, label: 'A' },
    });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('is-disabled');
  });

  it('默认插槽覆盖 label', () => {
    const wrapper = mount(URadio, {
      props: { value: 'a', label: '默认标签' },
      slots: { default: () => '自定义标签' },
    });
    expect(wrapper.find('.u-radio__label').text()).toBe('自定义标签');
  });

  it('暴露 focus 与 blur', () => {
    const wrapper = mount(URadio, { props: { value: 'a', label: 'A' }, attachTo: document.body });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void };
    vm.focus();
    expect(document.activeElement).toBe(wrapper.find('input').element);
    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.find('input').element);
    wrapper.unmount();
  });

  it('入口导出组件并暴露根元素与输入元素', () => {
    const wrapper = mount(URadio, { props: { value: 'a', label: 'A' } });
    expect(URadio).toBe(URadioComponent);
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      input: HTMLInputElement | null;
    };
    expect(vm.root).toBe(wrapper.element);
    expect(vm.input).toBe(wrapper.find('input').element);
  });

  it('无标签且无默认插槽时不渲染标签区域', () => {
    const wrapper = mount(URadio, { props: { value: 'a' } });
    expect(wrapper.find('.u-radio__label').exists()).toBe(false);
  });
});

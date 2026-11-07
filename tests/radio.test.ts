import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { URadio } from '../src';

describe('URadio', () => {
  it('选中态跟随 modelValue', () => {
    const wrapper = mount(URadio, { props: { modelValue: 'a', value: 'a', label: 'A' } });
    expect(wrapper.classes()).toContain('is-checked');
  });

  it('点击后回传值', async () => {
    const wrapper = mount(URadio, { props: { modelValue: 'a', value: 'b', label: 'B' } });
    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
  });
});

import type {
  Props as URadioProps,
  Emits as URadioEmits,
  Slots as URadioSlots,
} from './URadio.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    URadio?: UiloComponentDefault<URadioProps, URadioEmits, URadioSlots>;
  }
}

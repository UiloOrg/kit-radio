import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import VariantsDemo from '../../examples/VariantsDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['states', StatesDemo],
  ['sizes', SizesDemo],
  ['variants', VariantsDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}

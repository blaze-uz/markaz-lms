import '../css/app.css';

import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import { pageTitle } from './pageTitle';
import { ZiggyVue } from '../../vendor/tightenco/ziggy/dist';

createInertiaApp({
  title: pageTitle,
  resolve: name => {
    const pages = import.meta.glob('./Inertia/**/*.vue', { eager: true })
    return pages[`./Inertia/${name}.vue`]
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .use(ZiggyVue)
      .mount(el)
  },
})
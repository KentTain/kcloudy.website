import DefaultTheme from 'vitepress/theme';
import AppLayout from './AppLayout.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout: AppLayout,
};

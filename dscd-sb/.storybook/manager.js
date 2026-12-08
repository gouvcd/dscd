import { addons } from '@storybook/manager-api';
import { getPreferredColorScheme } from './dscd-theme';
import { version } from '../../package.json';

addons.setConfig({
  theme: getPreferredColorScheme(),
});

window.addEventListener('load', (event) => {
  const title = document.querySelector('#dscd button');
  title.append(` ${version}`);
})

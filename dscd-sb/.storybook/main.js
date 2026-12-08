/** @type { import('@storybook/html-vite').StorybookConfig } */

const config = {
  stories: ['../*.mdx', '../../src/dscd/**/*.mdx', '../../src/dscd/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  addons: [
    '@storybook/theming',
    '@storybook/addon-themes',
    '@whitespace/storybook-addon-html',
    '@storybook/addon-mdx-gfm',
    {
      name: '@storybook/addon-essentials',
      options: {
        backgrounds: false,
        actions: false,
        outline: false,
        grid: false,
        viewport: true,
      },
    }
  ],

  framework: {
    name: "@storybook/html-vite",
    options: {},
  },

  staticDirs: [
    "./static", 
    { from: "../../dist", to: "dist" }, 
    { from: "../../tool/example/img", to: "img" },
    { from: "../../src/dscd/component/checkbox/example/js", to: "js/checkbox"},
  ],

  docs: {}
};

export default config;

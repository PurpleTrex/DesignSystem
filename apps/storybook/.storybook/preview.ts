import type { Preview } from '@storybook/react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../../../packages/ui/src/tokens/tokens.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disable: true },
    layout: 'padded',
    docs: {
      toc: true,
    },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        Light: '',
        Dark: 'dark',
      },
      defaultTheme: 'Light',
      attributeName: 'data-theme',
    }),
  ],
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'Light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['Light', 'Dark'],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;

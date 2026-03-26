import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Binary switch (`role="switch"`) with 3 sizes, optional label/helper text, and configurable label position (left or right).',
      },
    },
  },
  argTypes: {
    size:          { control: 'select', options: ['sm', 'md', 'lg'] },
    labelPosition: { control: 'select', options: ['left', 'right'] },
    disabled:      { control: 'boolean' },
    label:         { control: 'text' },
    helperText:    { control: 'text' },
    testId:        { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: { label: 'Enable notifications', testId: 'toggle-notifications' },
};

export const Checked: Story = {
  args: { label: 'Dark mode', defaultChecked: true },
};

export const WithHelperText: Story = {
  args: {
    label: 'Marketing emails',
    helperText: 'Receive offers, product news, and updates.',
    defaultChecked: false,
  },
};

export const LabelLeft: Story = {
  args: { label: 'Airplane mode', labelPosition: 'left' },
};

export const Disabled: Story = {
  args: { label: 'Feature unavailable', disabled: true },
};

export const DisabledChecked: Story = {
  args: { label: 'Always on', disabled: true, defaultChecked: true },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Toggle size="sm" label="Small toggle" />
      <Toggle size="md" label="Medium toggle" />
      <Toggle size="lg" label="Large toggle" />
    </div>
  ),
};

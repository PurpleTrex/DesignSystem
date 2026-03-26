import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Compact label for status, category, or count. Supports 6 variants, 2 sizes, and an optional leading dot indicator.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'error', 'warning', 'accent', 'outline'] },
    size:    { control: 'select', options: ['sm', 'md'] },
    dot:     { control: 'boolean' },
    testId:  { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: 'Default', variant: 'default', testId: 'badge-default' },
};

export const Success: Story = {
  args: { children: 'Active', variant: 'success' },
};

export const Error: Story = {
  args: { children: 'Failed', variant: 'error' },
};

export const Warning: Story = {
  args: { children: 'Pending', variant: 'warning' },
};

export const Accent: Story = {
  args: { children: 'New', variant: 'accent' },
};

export const Outline: Story = {
  args: { children: 'Draft', variant: 'outline' },
};

export const WithDot: Story = {
  args: { children: 'Online', variant: 'success', dot: true, testId: 'badge-dot' },
};

export const SmallSize: Story = {
  args: { children: 'Beta', variant: 'accent', size: 'sm' },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="default">Default</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const WithDots: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="success" dot>Online</Badge>
      <Badge variant="error" dot>Offline</Badge>
      <Badge variant="warning" dot>Away</Badge>
    </div>
  ),
};

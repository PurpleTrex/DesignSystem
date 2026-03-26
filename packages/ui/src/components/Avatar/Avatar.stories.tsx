import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays a user avatar with image, initials fallback, 5 sizes, 2 shapes, and an optional status indicator dot.',
      },
    },
  },
  argTypes: {
    size:   { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    shape:  { control: 'select', options: ['circle', 'square'] },
    status: { control: 'select', options: [undefined, 'online', 'offline', 'busy', 'away'] },
    name:   { control: 'text' },
    src:    { control: 'text' },
    testId: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'Jane Doe',
    size: 'md',
    shape: 'circle',
    testId: 'avatar-image',
  },
};

export const WithInitials: Story = {
  args: {
    name: 'Jane Doe',
    size: 'md',
    shape: 'circle',
    testId: 'avatar-initials',
  },
};

export const StatusOnline: Story = {
  args: { name: 'Alice Johnson', size: 'md', status: 'online', testId: 'avatar-online' },
};

export const StatusBusy: Story = {
  args: { name: 'Bob Smith', size: 'md', status: 'busy' },
};

export const StatusAway: Story = {
  args: { name: 'Carol White', size: 'md', status: 'away' },
};

export const StatusOffline: Story = {
  args: { name: 'Dan Brown', size: 'md', status: 'offline' },
};

export const Square: Story = {
  args: { name: 'Eve Black', size: 'md', shape: 'square' },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Avatar name="A B" size="xs" />
      <Avatar name="A B" size="sm" />
      <Avatar name="A B" size="md" />
      <Avatar name="A B" size="lg" />
      <Avatar name="A B" size="xl" />
    </div>
  ),
};

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Avatar name="Online" size="md" status="online" />
      <Avatar name="Busy" size="md" status="busy" />
      <Avatar name="Away" size="md" status="away" />
      <Avatar name="Off" size="md" status="offline" />
    </div>
  ),
};

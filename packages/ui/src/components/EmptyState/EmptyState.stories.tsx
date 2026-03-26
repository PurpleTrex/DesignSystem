import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState, EmptyStateIcons } from './EmptyState';
import { Button } from '../Button';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Placeholder for empty lists, search results, or restricted access states. Comes with 3 built-in icon presets and supports primary + secondary action slots.',
      },
    },
  },
  argTypes: {
    size:     { control: 'select', options: ['sm', 'md', 'lg'] },
    bordered: { control: 'boolean' },
    testId:   { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const NoData: Story = {
  args: {
    icon: <EmptyStateIcons.NoData />,
    title: 'No data yet',
    description: 'Create your first entry to get started.',
    action: <Button variant="primary" size="sm">Create entry</Button>,
    testId: 'empty-no-data',
  },
};

export const NoResults: Story = {
  args: {
    icon: <EmptyStateIcons.NoResults />,
    title: 'No results found',
    description: 'Try adjusting your search or filter criteria.',
    action: <Button variant="ghost" size="sm">Clear filters</Button>,
  },
};

export const NoAccess: Story = {
  args: {
    icon: <EmptyStateIcons.NoAccess />,
    title: 'Access restricted',
    description: 'You do not have permission to view this page.',
    action: <Button variant="primary" size="sm">Request access</Button>,
  },
};

export const Bordered: Story = {
  args: {
    icon: <EmptyStateIcons.NoData />,
    title: 'Drop files here',
    description: 'Drag and drop files to upload, or click to browse.',
    bordered: true,
    testId: 'empty-bordered',
  },
};

export const WithSecondaryAction: Story = {
  args: {
    icon: <EmptyStateIcons.NoData />,
    title: 'Your inbox is empty',
    description: 'When you receive messages, they will appear here.',
    action: <Button variant="primary" size="sm">Invite teammates</Button>,
    secondaryAction: <Button variant="ghost" size="sm">Learn more</Button>,
  },
};

export const Small: Story = {
  args: {
    icon: <EmptyStateIcons.NoResults />,
    title: 'Nothing here',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    icon: <EmptyStateIcons.NoData />,
    title: 'Get started with your project',
    description: 'Add your first component to begin building.',
    action: <Button variant="primary">Add component</Button>,
    size: 'lg',
  },
};

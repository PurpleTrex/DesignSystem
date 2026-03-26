import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton, Spinner, Progress } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Loading placeholder components: `Skeleton` for content placeholders, `Spinner` for in-progress indicators, and `Progress` for determinate progress bars.',
      },
    },
  },
  argTypes: {
    circle: { control: 'boolean' },
    width:  { control: 'text' },
    height: { control: 'text' },
    lines:  { control: 'number' },
    testId: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Line: Story = {
  args: { width: '240px', height: '1em', testId: 'skeleton-line' },
  decorators: [(Story) => <div style={{ width: 300 }}><Story /></div>],
};

export const Circle: Story = {
  args: { circle: true, width: '48px', height: '48px', testId: 'skeleton-circle' },
};

export const MultiLine: Story = {
  args: { lines: 4, height: '1em', testId: 'skeleton-multiline' },
  decorators: [(Story) => <div style={{ width: 300 }}><Story /></div>],
};

export const CardSkeleton: Story = {
  name: 'Composed — Card skeleton',
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', width: 300 }}>
      <Skeleton circle width="40px" height="40px" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Skeleton height="1em" width="60%" />
        <Skeleton height="0.85em" />
        <Skeleton height="0.85em" width="85%" />
      </div>
    </div>
  ),
};

export const SpinnerDefault: Story = {
  name: 'Spinner — Default',
  render: () => <Spinner size="md" testId="spinner" />,
};

export const SpinnerSizes: Story = {
  name: 'Spinner — Sizes',
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};

export const ProgressDefault: Story = {
  name: 'Progress — Default',
  render: () => (
    <div style={{ width: 320 }}>
      <Progress value={65} label="Uploading..." showValue testId="progress" />
    </div>
  ),
};

export const ProgressVariants: Story = {
  name: 'Progress — Variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 320 }}>
      <Progress value={70} variant="default"  label="Default" showValue />
      <Progress value={85} variant="success"  label="Success" showValue />
      <Progress value={45} variant="warning"  label="Warning" showValue />
      <Progress value={30} variant="error"    label="Error"   showValue />
    </div>
  ),
};

export const ProgressAnimated: Story = {
  name: 'Progress — Animated',
  render: () => (
    <div style={{ width: 320 }}>
      <Progress value={60} variant="success" animated label="Syncing..." showValue />
    </div>
  ),
};

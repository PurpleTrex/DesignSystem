import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip, Popover } from './Tooltip';
import { Button } from '../Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Two floating UI primitives built on Radix UI: `Tooltip` for simple hover labels, and `Popover` for richer interactive panels with a header and close button.',
      },
    },
  },
  argTypes: {
    side:          { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    delayDuration: { control: 'number' },
    testId:        { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    content: 'This is a tooltip',
    side: 'top',
    testId: 'tooltip',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="secondary">Hover me</Button>
    </Tooltip>
  ),
};

export const Bottom: Story = {
  render: () => (
    <Tooltip content="Tooltip on the bottom" side="bottom">
      <Button variant="secondary">Bottom</Button>
    </Tooltip>
  ),
};

export const Left: Story = {
  render: () => (
    <Tooltip content="Tooltip on the left" side="left">
      <Button variant="secondary">Left</Button>
    </Tooltip>
  ),
};

export const Right: Story = {
  render: () => (
    <Tooltip content="Tooltip on the right" side="right">
      <Button variant="secondary">Right</Button>
    </Tooltip>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Tooltip
      content={
        <span>
          <strong>Keyboard shortcut</strong>
          <br />
          Press <kbd>⌘K</kbd> to open
        </span>
      }
    >
      <Button variant="ghost">Rich tooltip</Button>
    </Tooltip>
  ),
};

export const PopoverDefault: Story = {
  name: 'Popover — Default',
  render: () => (
    <Popover
      trigger={<Button variant="secondary">Open popover</Button>}
      title="Quick settings"
      testId="popover"
    >
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
        Popover body content goes here. Can contain any React node.
      </p>
    </Popover>
  ),
};

export const PopoverControlled: Story = {
  name: 'Popover — Controlled',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <Popover
          open={open}
          onOpenChange={setOpen}
          trigger={<Button variant="primary">Controlled popover</Button>}
          title="Details"
        >
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            This popover is controlled externally.
          </p>
        </Popover>
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Close externally
        </Button>
      </div>
    );
  },
};

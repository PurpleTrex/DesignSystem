import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from './Drawer';
import { Button } from '../Button';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Side panel dialog. Slides in from any edge (left, right, top, bottom) with 4 size options. Managed by `open` / `onOpenChange` props.',
      },
    },
  },
  argTypes: {
    side:        { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
    size:        { control: 'select', options: ['sm', 'md', 'lg', 'full'] },
    hideClose:   { control: 'boolean' },
    testId:      { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

function DrawerDemo(props: Partial<React.ComponentProps<typeof Drawer>>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title={props.title ?? 'Drawer Title'}
        description={props.description}
        side={props.side ?? 'right'}
        size={props.size ?? 'md'}
        hideClose={props.hideClose}
        footer={props.footer}
        testId={props.testId}
      >
        {props.children ?? (
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Drawer content goes here. This can be any React node.
          </p>
        )}
      </Drawer>
    </>
  );
}

export const Right: Story = {
  render: () => <DrawerDemo title="Edit Profile" description="Update your personal information." testId="drawer-right" />,
};

export const Left: Story = {
  render: () => <DrawerDemo title="Navigation" side="left" />,
};

export const Bottom: Story = {
  render: () => <DrawerDemo title="Quick Actions" side="bottom" size="sm" />,
};

export const Top: Story = {
  render: () => <DrawerDemo title="Notification" side="top" size="sm" />,
};

export const Large: Story = {
  render: () => <DrawerDemo title="Detail View" size="lg" description="A larger drawer for complex content." />,
};

export const WithFooter: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>Open with Footer</Button>
        <Drawer
          open={open}
          onOpenChange={setOpen}
          title="Confirm Changes"
          description="Review and save your changes."
          footer={
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Save</Button>
            </div>
          }
          testId="drawer-footer"
        >
          <p style={{ color: 'var(--color-text-secondary)' }}>Content with a footer action bar.</p>
        </Drawer>
      </>
    );
  },
};

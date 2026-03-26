import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Accessible dialog built on Radix UI. 5 size options, title/description/footer slots, optional close button, and a `preventClose` guard. Uses spring animations.',
      },
    },
  },
  argTypes: {
    size:         { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
    hideClose:    { control: 'boolean' },
    preventClose: { control: 'boolean' },
    testId:       { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

function ModalDemo(props: Partial<React.ComponentProps<typeof Modal>>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={props.title ?? 'Modal Title'}
        description={props.description}
        size={props.size ?? 'md'}
        hideClose={props.hideClose}
        preventClose={props.preventClose}
        footer={props.footer}
        testId={props.testId}
      >
        {props.children ?? (
          <p style={{ color: 'var(--color-text-secondary)' }}>
            This is the modal body. Place your content here.
          </p>
        )}
      </Modal>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <ModalDemo
      title="Edit profile"
      description="Make changes to your profile here."
      testId="modal-edit-profile"
    />
  ),
};

export const Small: Story = {
  render: () => <ModalDemo title="Confirm" size="sm" />,
};

export const Large: Story = {
  render: () => (
    <ModalDemo
      title="Terms & Conditions"
      size="lg"
      description="Please read our terms before continuing."
    />
  ),
};

export const WithFooter: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>Open with Footer</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Delete account"
          description="This action cannot be undone."
          size="sm"
          footer={
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
            </div>
          }
          testId="modal-confirm"
        >
          <p style={{ color: 'var(--color-text-secondary)' }}>
            All your data will be permanently removed.
          </p>
        </Modal>
      </>
    );
  },
};

export const PreventClose: Story = {
  render: () => (
    <ModalDemo
      title="Processing payment"
      description="Please wait while we process your payment."
      preventClose
      hideClose
    />
  ),
};

export const WithoutClose: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>Open</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="No close button"
          hideClose
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="primary" onClick={() => setOpen(false)}>Done</Button>
            </div>
          }
        >
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Close button is hidden. Use the footer action to dismiss.
          </p>
        </Modal>
      </>
    );
  },
};

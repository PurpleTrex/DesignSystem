import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';
import { Button } from '../Button';

const meta: Meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Context-based notification system. Wrap your app in `ToastProvider` and call `useToast()` anywhere to fire toasts. 5 variants, 6 position options, configurable auto-dismiss duration.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

function ToastDemo({ variant, position }: { variant?: string; position?: string }) {
  const { toast } = useToast();

  const fire = () => {
    toast({
      variant: (variant as any) ?? 'default',
      title: variantMeta[variant ?? 'default'].title,
      description: variantMeta[variant ?? 'default'].description,
      duration: 4000,
      testId: `toast-${variant ?? 'default'}`,
    });
  };

  return (
    <Button variant="primary" onClick={fire}>
      Show {variant ?? 'default'} toast
    </Button>
  );
}

const variantMeta: Record<string, { title: string; description?: string }> = {
  default: { title: 'Update available',    description: 'A new version has been released.' },
  success: { title: 'Changes saved',       description: 'Your profile has been updated.' },
  error:   { title: 'Something went wrong',description: 'Unable to save changes. Please try again.' },
  warning: { title: 'Session expiring',    description: 'You will be logged out in 5 minutes.' },
  info:    { title: 'New message',         description: 'You have 3 unread messages.' },
};

function WithProvider({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}

export const Default: Story = {
  render: () => (
    <WithProvider>
      <ToastDemo variant="default" />
    </WithProvider>
  ),
};

export const Success: Story = {
  render: () => (
    <WithProvider>
      <ToastDemo variant="success" />
    </WithProvider>
  ),
};

export const Error: Story = {
  render: () => (
    <WithProvider>
      <ToastDemo variant="error" />
    </WithProvider>
  ),
};

export const Warning: Story = {
  render: () => (
    <WithProvider>
      <ToastDemo variant="warning" />
    </WithProvider>
  ),
};

export const Info: Story = {
  render: () => (
    <WithProvider>
      <ToastDemo variant="info" />
    </WithProvider>
  ),
};

export const AllVariants: Story = {
  render: () => {
    function AllButtons() {
      const { toast } = useToast();
      return (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {(Object.keys(variantMeta) as string[]).map((v) => (
            <Button
              key={v}
              variant="secondary"
              size="sm"
              onClick={() =>
                toast({
                  variant: v as any,
                  title: variantMeta[v].title,
                  description: variantMeta[v].description,
                })
              }
            >
              {v}
            </Button>
          ))}
        </div>
      );
    }

    return (
      <WithProvider>
        <AllButtons />
      </WithProvider>
    );
  },
};

export const TopRight: Story = {
  render: () => {
    function Demo() {
      const { toast } = useToast();
      return (
        <Button variant="primary" onClick={() => toast({ title: 'Top right', variant: 'info' })}>
          Top-right toast
        </Button>
      );
    }
    return (
      <ToastProvider position="top-right">
        <Demo />
      </ToastProvider>
    );
  },
};

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Tabbed navigation with line, pill, and enclosed variants. Supports badge counts, icons, disabled tabs, and inline panel rendering.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['line', 'pill', 'enclosed'] },
    testId:  { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const basicTabs = [
  { value: 'overview',  label: 'Overview' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'settings',  label: 'Settings' },
];

function TabsDemo(props: Partial<React.ComponentProps<typeof Tabs>>) {
  const [active, setActive] = useState(props.activeTab ?? props.tabs?.[0]?.value ?? 'overview');
  return (
    <div style={{ width: 480 }}>
      <Tabs
        tabs={props.tabs ?? basicTabs}
        activeTab={active}
        onChange={setActive}
        variant={props.variant ?? 'line'}
        panels={props.panels}
        testId={props.testId}
      />
    </div>
  );
}

export const Line: Story = {
  render: () => <TabsDemo variant="line" testId="tabs-line" />,
};

export const Pill: Story = {
  render: () => <TabsDemo variant="pill" />,
};

export const Enclosed: Story = {
  render: () => <TabsDemo variant="enclosed" />,
};

export const WithPanels: Story = {
  render: () => (
    <TabsDemo
      variant="line"
      panels={{
        overview:  <p style={{ padding: '1rem 0', color: 'var(--color-text-secondary)' }}>Overview content</p>,
        analytics: <p style={{ padding: '1rem 0', color: 'var(--color-text-secondary)' }}>Analytics charts here</p>,
        settings:  <p style={{ padding: '1rem 0', color: 'var(--color-text-secondary)' }}>Settings form here</p>,
      }}
      testId="tabs-panels"
    />
  ),
};

export const WithBadges: Story = {
  render: () => (
    <TabsDemo
      tabs={[
        { value: 'inbox',   label: 'Inbox',   badge: 12 },
        { value: 'sent',    label: 'Sent' },
        { value: 'drafts',  label: 'Drafts',  badge: 3 },
        { value: 'trash',   label: 'Trash' },
      ]}
      variant="line"
    />
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <TabsDemo
      tabs={[
        { value: 'active',   label: 'Active' },
        { value: 'billing',  label: 'Billing' },
        { value: 'advanced', label: 'Advanced', disabled: true },
      ]}
      variant="pill"
    />
  ),
};

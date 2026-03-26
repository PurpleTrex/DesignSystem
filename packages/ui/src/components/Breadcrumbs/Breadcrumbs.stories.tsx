import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from './Breadcrumbs';

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Navigation trail showing the user\'s location within a hierarchy. Supports link, button, and plain text items, a custom separator, and automatic collapsing via `maxItems`.',
      },
    },
  },
  argTypes: {
    separator: { control: false },
    testId:    { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {
  args: {
    testId: 'breadcrumbs',
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Details' },
    ],
  },
};

export const WithLinks: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Settings', href: '/settings' },
      { label: 'Profile', href: '/settings/profile' },
      { label: 'Edit' },
    ],
  },
};

export const WithButtons: Story = {
  args: {
    items: [
      { label: 'Home', onClick: () => {} },
      { label: 'Library', onClick: () => {} },
      { label: 'Current Page' },
    ],
  },
};

export const Collapsed: Story = {
  args: {
    maxItems: 3,
    items: [
      { label: 'Home', href: '/' },
      { label: 'Catalogue', href: '/catalogue' },
      { label: 'Category', href: '/catalogue/category' },
      { label: 'Subcategory', href: '/catalogue/category/sub' },
      { label: 'Item' },
    ],
  },
};

export const CustomSeparator: Story = {
  args: {
    separator: <span style={{ color: 'var(--color-text-muted)' }}>/</span>,
    items: [
      { label: 'Home', href: '/' },
      { label: 'Documents', href: '/docs' },
      { label: 'Report.pdf' },
    ],
  },
};

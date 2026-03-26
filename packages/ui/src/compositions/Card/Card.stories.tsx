import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

const meta: Meta<typeof Card> = {
  title: 'Compositions/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Flexible container with 4 variants, interactive mode (hover/tap animations), and media/header/footer slot layout. `padding` controls inner spacing.',
      },
    },
  },
  argTypes: {
    variant:     { control: 'select', options: ['default', 'outlined', 'elevated', 'ghost'] },
    padding:     { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    interactive: { control: 'boolean' },
    selected:    { control: 'boolean' },
    testId:      { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    variant: 'default',
    padding: 'md',
    testId: 'card-default',
    children: <p style={{ color: 'var(--color-text-secondary)' }}>This is the card body content.</p>,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    padding: 'md',
    children: <p style={{ color: 'var(--color-text-secondary)' }}>Outlined card variant.</p>,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    padding: 'md',
    children: <p style={{ color: 'var(--color-text-secondary)' }}>Elevated card with shadow.</p>,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    padding: 'md',
    children: <p style={{ color: 'var(--color-text-secondary)' }}>Ghost card, no background.</p>,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Interactive: Story = {
  args: {
    interactive: true,
    variant: 'outlined',
    padding: 'md',
    testId: 'card-interactive',
    children: <p style={{ color: 'var(--color-text-secondary)' }}>Hover and click me.</p>,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const WithHeader: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Card
        variant="outlined"
        header={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>Monthly Revenue</strong>
            <Badge variant="success" dot>Live</Badge>
          </div>
        }
        testId="card-with-header"
      >
        <p style={{ fontSize: '2rem', fontWeight: 700 }}>$24,500</p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>+12% from last month</p>
      </Card>
    </div>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Card
        variant="default"
        header={<strong>Project Alpha</strong>}
        footer={
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <Button variant="ghost" size="sm">Cancel</Button>
            <Button variant="primary" size="sm">Open</Button>
          </div>
        }
        testId="card-with-footer"
      >
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
          A sample project description that spans a couple of lines.
        </p>
      </Card>
    </div>
  ),
};

export const WithMedia: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Card
        variant="default"
        media={
          <div style={{ background: 'var(--color-accent-muted)', height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
            Media slot
          </div>
        }
        header={<strong>Blog Post Title</strong>}
        footer={<Button variant="link" size="sm">Read more →</Button>}
        testId="card-media"
      >
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
          A short excerpt from the blog post content goes here.
        </p>
      </Card>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: 640 }}>
      {(['default', 'outlined', 'elevated', 'ghost'] as const).map((variant) => (
        <Card key={variant} variant={variant} header={<strong style={{ textTransform: 'capitalize' }}>{variant}</strong>}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Card body text.</p>
        </Card>
      ))}
    </div>
  ),
};

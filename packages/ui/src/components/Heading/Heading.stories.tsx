import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Semantic heading element (h1–h6) with visual size decoupled from HTML level. The `size` prop lets you render an h1 that looks small, or an h3 that looks like a hero title.',
      },
    },
  },
  argTypes: {
    level:  { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    size:   { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
    muted:  { control: 'boolean' },
    testId: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  args: { children: 'The quick brown fox', level: 2, testId: 'heading' },
};

export const H1: Story = {
  args: { children: 'Page Title', level: 1 },
};

export const H3: Story = {
  args: { children: 'Section Heading', level: 3 },
};

export const Muted: Story = {
  args: { children: 'Muted heading', level: 2, muted: true },
};

export const DecoupledSize: Story = {
  name: 'Decoupled size (h1 looks like sm)',
  args: { children: 'I am an h1 but visually small', level: 1, size: 'sm' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Heading level={2} size="2xl">Size 2xl</Heading>
      <Heading level={2} size="xl">Size xl</Heading>
      <Heading level={2} size="lg">Size lg</Heading>
      <Heading level={2} size="md">Size md</Heading>
      <Heading level={2} size="sm">Size sm</Heading>
      <Heading level={2} size="xs">Size xs</Heading>
    </div>
  ),
};

export const SemanticLevels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Heading level={4}>Heading 4</Heading>
      <Heading level={5}>Heading 5</Heading>
      <Heading level={6}>Heading 6</Heading>
    </div>
  ),
};

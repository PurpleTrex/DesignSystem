import type { Meta, StoryObj } from '@storybook/react';
import { HeroSection } from './HeroSection';
import { Button } from '../../components/Button';

const meta: Meta<typeof HeroSection> = {
  title: 'Compositions/HeroSection',
  component: HeroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Animated page hero built from `Heading` and staggered Framer Motion children. Slots for eyebrow label, title, subtitle, actions, and a media area. Supports centered and left-aligned layouts.',
      },
    },
  },
  argTypes: {
    align:    { control: 'select', options: ['left', 'center'] },
    eyebrow:  { control: 'text' },
    title:    { control: 'text' },
    subtitle: { control: 'text' },
    testId:   { control: 'text' },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '4rem 2rem', background: 'var(--color-bg-base)' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HeroSection>;

export const Centered: Story = {
  args: {
    eyebrow: 'Design System v1.0',
    title: 'Build faster, ship better',
    subtitle: 'A production-ready component library with tokens, accessibility, and E2E testability built in from day one.',
    align: 'center',
    testId: 'hero-centered',
    actions: (
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <Button variant="primary" size="lg">Get started</Button>
        <Button variant="secondary" size="lg">View components</Button>
      </div>
    ),
  },
};

export const LeftAligned: Story = {
  args: {
    eyebrow: 'Now in public beta',
    title: 'Your new design foundation',
    subtitle: 'Clone devkit, run install, and every button, modal, and pattern works out of the box.',
    align: 'left',
    actions: (
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <Button variant="primary" size="lg">Clone devkit</Button>
        <Button variant="ghost" size="lg">Read docs</Button>
      </div>
    ),
  },
};

export const WithMedia: Story = {
  args: {
    eyebrow: 'Introducing',
    title: 'Components that scale',
    subtitle: 'Built for teams who need consistency across every product.',
    align: 'center',
    testId: 'hero-media',
    actions: (
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <Button variant="primary">Explore components</Button>
      </div>
    ),
    media: (
      <div
        style={{
          width: '100%',
          maxWidth: 600,
          height: 280,
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-accent-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-accent)',
          fontSize: '0.875rem',
          fontWeight: 500,
        }}
      >
        Media slot (image / illustration)
      </div>
    ),
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Welcome back',
    align: 'center',
  },
};

export const WithEyebrow: Story = {
  args: {
    eyebrow: '🎉 Just launched',
    title: 'Dark mode is here',
    subtitle: 'Toggle data-theme="dark" on the root element and the whole UI switches instantly.',
    align: 'center',
    actions: (
      <Button variant="primary">Learn more</Button>
    ),
  },
};

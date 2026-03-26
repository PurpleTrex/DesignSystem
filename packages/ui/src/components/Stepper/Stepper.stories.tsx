import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Sequential progress indicator. Supports horizontal/vertical orientation, numbered/dots/default icon variants, and per-step status overrides (complete, current, upcoming, error).',
      },
    },
  },
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    variant:     { control: 'select', options: ['default', 'numbered', 'dots'] },
    activeStep:  { control: 'number' },
    testId:      { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

const basicSteps = [
  { label: 'Account setup',  description: 'Create your credentials' },
  { label: 'Profile info',   description: 'Tell us about yourself' },
  { label: 'Preferences',    description: 'Customise your experience' },
  { label: 'Review & submit' },
];

export const Numbered: Story = {
  args: {
    steps: basicSteps,
    activeStep: 1,
    variant: 'numbered',
    testId: 'stepper-numbered',
  },
  decorators: [(Story) => <div style={{ width: 600 }}><Story /></div>],
};

export const FirstStep: Story = {
  args: { steps: basicSteps, activeStep: 0, variant: 'numbered' },
  decorators: [(Story) => <div style={{ width: 600 }}><Story /></div>],
};

export const LastStep: Story = {
  args: { steps: basicSteps, activeStep: 3, variant: 'numbered' },
  decorators: [(Story) => <div style={{ width: 600 }}><Story /></div>],
};

export const Dots: Story = {
  args: { steps: basicSteps, activeStep: 2, variant: 'dots' },
  decorators: [(Story) => <div style={{ width: 600 }}><Story /></div>],
};

export const Vertical: Story = {
  args: {
    steps: basicSteps,
    activeStep: 1,
    variant: 'numbered',
    orientation: 'vertical',
  },
};

export const WithError: Story = {
  args: {
    steps: [
      { label: 'Account setup',  status: 'complete' },
      { label: 'Payment info',   status: 'error', description: 'Card declined' },
      { label: 'Confirmation',   status: 'upcoming' },
    ],
    activeStep: 1,
    variant: 'numbered',
    testId: 'stepper-error',
  },
  decorators: [(Story) => <div style={{ width: 500 }}><Story /></div>],
};

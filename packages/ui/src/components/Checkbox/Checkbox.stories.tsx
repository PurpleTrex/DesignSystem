import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox, Radio, RadioGroup } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Selection controls: `Checkbox` for independent boolean values, `Radio` for mutually exclusive choices, and `RadioGroup` for grouped radio sets.',
      },
    },
  },
  argTypes: {
    label:         { control: 'text' },
    helperText:    { control: 'text' },
    disabled:      { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    testId:        { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: { label: 'Accept terms and conditions', testId: 'checkbox-terms' },
};

export const Checked: Story = {
  args: { label: 'Notify me by email', defaultChecked: true },
};

export const WithHelperText: Story = {
  args: {
    label: 'Subscribe to newsletter',
    helperText: 'You can unsubscribe at any time.',
  },
};

export const Indeterminate: Story = {
  args: { label: 'Select all', indeterminate: true },
};

export const Disabled: Story = {
  args: { label: 'Disabled option', disabled: true },
};

export const DisabledChecked: Story = {
  args: { label: 'Read-only checked', disabled: true, defaultChecked: true },
};

export const RadioStandalone: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Radio name="plan" value="starter" label="Starter" defaultChecked />
      <Radio name="plan" value="pro" label="Pro" />
      <Radio name="plan" value="enterprise" label="Enterprise" disabled />
    </div>
  ),
};

export const RadioGroupVertical: Story = {
  render: () => {
    const [value, setValue] = useState('monthly');
    return (
      <RadioGroup
        name="billing"
        label="Billing cycle"
        value={value}
        onChange={setValue}
        options={[
          { value: 'monthly',  label: 'Monthly',  helperText: 'Billed every month' },
          { value: 'annual',   label: 'Annual',   helperText: 'Save 20% vs monthly' },
          { value: 'lifetime', label: 'Lifetime', helperText: 'One-time payment', disabled: true },
        ]}
        testId="radio-billing"
      />
    );
  },
};

export const RadioGroupHorizontal: Story = {
  render: () => {
    const [value, setValue] = useState('light');
    return (
      <RadioGroup
        name="theme"
        label="Theme"
        value={value}
        onChange={setValue}
        direction="horizontal"
        options={[
          { value: 'light', label: 'Light' },
          { value: 'dark',  label: 'Dark' },
          { value: 'auto',  label: 'Auto' },
        ]}
      />
    );
  },
};

import type { Meta, StoryObj } from '@storybook/react';
import { Input, Textarea } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Text input with 3 sizes, 4 validation states, optional label, helper text, error message, and left/right adornment slots. `Textarea` is exported from the same module.',
      },
    },
  },
  argTypes: {
    size:         { control: 'select', options: ['sm', 'md', 'lg'] },
    state:        { control: 'select', options: ['default', 'error', 'success', 'warning'] },
    type:         { control: 'select', options: ['text', 'password', 'email', 'number', 'search', 'url', 'tel'] },
    disabled:     { control: 'boolean' },
    fullWidth:    { control: 'boolean' },
    label:        { control: 'text' },
    helperText:   { control: 'text' },
    errorMessage: { control: 'text' },
    placeholder:  { control: 'text' },
    testId:       { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    type: 'email',
    testId: 'input-email',
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'Must be 3–20 characters.',
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const ErrorState: Story = {
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    errorMessage: 'Please enter a valid email address.',
    defaultValue: 'notanemail',
    testId: 'input-error',
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const SuccessState: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    state: 'success',
    defaultValue: 'jane_doe',
    helperText: 'Username is available.',
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const WarningState: Story = {
  args: {
    label: 'Password',
    type: 'password',
    state: 'warning',
    defaultValue: 'weak',
    helperText: 'Password is too weak.',
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Disabled: Story = {
  args: {
    label: 'Locked field',
    defaultValue: 'Read-only value',
    disabled: true,
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 320 }}>
      <Input size="sm" placeholder="Small input" />
      <Input size="md" placeholder="Medium input" />
      <Input size="lg" placeholder="Large input" />
    </div>
  ),
};

export const WithAdornments: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 320 }}>
      <Input
        placeholder="Search..."
        leftAdornment={<span aria-hidden>🔍</span>}
      />
      <Input
        placeholder="0.00"
        leftAdornment={<span style={{ color: 'var(--color-text-muted)' }}>$</span>}
        rightAdornment={<span style={{ color: 'var(--color-text-muted)' }}>USD</span>}
      />
    </div>
  ),
};

export const TextareaDefault: Story = {
  name: 'Textarea — Default',
  render: () => (
    <div style={{ width: 320 }}>
      <Textarea
        label="Message"
        placeholder="Write your message here..."
        helperText="Max 500 characters."
        testId="textarea-message"
      />
    </div>
  ),
};

export const TextareaError: Story = {
  name: 'Textarea — Error',
  render: () => (
    <div style={{ width: 320 }}>
      <Textarea
        label="Description"
        errorMessage="Description is required."
        defaultValue=""
      />
    </div>
  ),
};

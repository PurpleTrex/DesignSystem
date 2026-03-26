import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FormLayout, FormRow, FormSection, FormActions } from './FormLayout';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Toggle } from '../../components/Toggle';
import { Button } from '../../components/Button';

const meta: Meta<typeof FormLayout> = {
  title: 'Compositions/FormLayout',
  component: FormLayout,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Form scaffolding system: `FormLayout` (the `<form>` wrapper), `FormSection` (titled groups), `FormRow` (multi-column grid), and `FormActions` (submit bar with alignment control).',
      },
    },
  },
  argTypes: {
    gap:    { control: 'select', options: ['sm', 'md', 'lg'] },
    testId: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FormLayout>;

export const BasicForm: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <FormLayout testId="form-basic" onSubmit={(e) => e.preventDefault()}>
        <FormSection title="Personal information" description="Used for your public profile." testId="section-personal">
          <FormRow testId="row-name">
            <Input label="First name" placeholder="Jane" />
            <Input label="Last name" placeholder="Doe" />
          </FormRow>
          <Input label="Email address" type="email" placeholder="jane@example.com" />
        </FormSection>

        <FormActions testId="actions-basic">
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary" type="submit">Save changes</Button>
        </FormActions>
      </FormLayout>
    </div>
  ),
};

export const TwoSections: Story = {
  render: () => {
    const [notifications, setNotifications] = useState(false);
    const [marketing, setMarketing] = useState(true);

    return (
      <div style={{ width: 480 }}>
        <FormLayout onSubmit={(e) => e.preventDefault()}>
          <FormSection title="Account" description="Update your login credentials." testId="section-account">
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="New password" type="password" placeholder="••••••••" />
          </FormSection>

          <FormSection title="Notifications" description="Choose how we contact you." testId="section-notifs">
            <Toggle
              label="Product updates"
              helperText="Receive news about new features."
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <Toggle
              label="Marketing emails"
              helperText="Offers and promotions."
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
            />
          </FormSection>

          <FormActions align="right">
            <Button variant="ghost">Discard</Button>
            <Button variant="primary" type="submit">Save</Button>
          </FormActions>
        </FormLayout>
      </div>
    );
  },
};

export const ThreeColumnRow: Story = {
  render: () => (
    <div style={{ width: 600 }}>
      <FormLayout onSubmit={(e) => e.preventDefault()}>
        <FormSection title="Address">
          <FormRow columns={3}>
            <Input label="City" placeholder="London" />
            <Input label="State" placeholder="ENG" />
            <Input label="Postcode" placeholder="EC1A 1BB" />
          </FormRow>
          <Input label="Street address" placeholder="123 Main St" />
        </FormSection>
        <FormActions align="between">
          <Button variant="ghost">Back</Button>
          <Button variant="primary" type="submit">Continue</Button>
        </FormActions>
      </FormLayout>
    </div>
  ),
};

export const WithSelect: Story = {
  render: () => {
    const [role, setRole] = useState('');
    return (
      <div style={{ width: 480 }}>
        <FormLayout onSubmit={(e) => e.preventDefault()}>
          <FormSection title="Team member" description="Invite a new member to your workspace.">
            <Input label="Email address" type="email" placeholder="colleague@company.com" />
            <Select
              label="Role"
              options={[
                { value: 'viewer', label: 'Viewer' },
                { value: 'editor', label: 'Editor' },
                { value: 'admin',  label: 'Admin' },
              ]}
              value={role}
              onChange={(v) => setRole(v as string)}
              placeholder="Select a role..."
            />
          </FormSection>
          <FormActions>
            <Button variant="ghost">Cancel</Button>
            <Button variant="primary" type="submit">Send invite</Button>
          </FormActions>
        </FormLayout>
      </div>
    );
  },
};

export const ActionsAlignment: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 400 }}>
      {(['left', 'center', 'right', 'between'] as const).map((align) => (
        <div key={align}>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>align="{align}"</p>
          <FormActions align={align}>
            <Button variant="ghost" size="sm">Cancel</Button>
            <Button variant="primary" size="sm">Submit</Button>
          </FormActions>
        </div>
      ))}
    </div>
  ),
};

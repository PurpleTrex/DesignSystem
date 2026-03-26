import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Custom dropdown with single/multi-select, search, clear, grouped options, and 3 size variants. Animated dropdown panel with keyboard navigation.',
      },
    },
  },
  argTypes: {
    size:       { control: 'select', options: ['sm', 'md', 'lg'] },
    multiple:   { control: 'boolean' },
    searchable: { control: 'boolean' },
    clearable:  { control: 'boolean' },
    disabled:   { control: 'boolean' },
    fullWidth:  { control: 'boolean' },
    testId:     { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'au', label: 'Australia' },
];

const groupedOptions = [
  { value: 'react',   label: 'React',      group: 'Frontend' },
  { value: 'vue',     label: 'Vue',        group: 'Frontend' },
  { value: 'angular', label: 'Angular',    group: 'Frontend' },
  { value: 'node',    label: 'Node.js',    group: 'Backend' },
  { value: 'django',  label: 'Django',     group: 'Backend' },
  { value: 'rails',   label: 'Rails',      group: 'Backend' },
];

function SelectDemo(props: Partial<React.ComponentProps<typeof Select>>) {
  const [value, setValue] = useState<string | string[]>(props.multiple ? [] : '');
  return (
    <div style={{ width: 300 }}>
      <Select
        options={props.options ?? countryOptions}
        value={value}
        onChange={setValue}
        label={props.label}
        placeholder={props.placeholder}
        size={props.size}
        multiple={props.multiple}
        searchable={props.searchable}
        clearable={props.clearable}
        disabled={props.disabled}
        helperText={props.helperText}
        errorMessage={props.errorMessage}
        testId={props.testId}
      />
    </div>
  );
}

export const Default: Story = {
  render: () => <SelectDemo label="Country" placeholder="Select a country" testId="select-country" />,
};

export const WithClear: Story = {
  render: () => <SelectDemo label="Country" clearable />,
};

export const Searchable: Story = {
  render: () => <SelectDemo label="Country" searchable placeholder="Search countries..." />,
};

export const MultiSelect: Story = {
  render: () => <SelectDemo label="Tags" multiple placeholder="Select tags..." />,
};

export const MultiSearchable: Story = {
  render: () => <SelectDemo label="Frameworks" multiple searchable clearable options={groupedOptions} />,
};

export const Grouped: Story = {
  render: () => <SelectDemo label="Technology" options={groupedOptions} searchable />,
};

export const WithError: Story = {
  render: () => <SelectDemo label="Country" errorMessage="Please select a country." />,
};

export const WithHelper: Story = {
  render: () => <SelectDemo label="Country" helperText="We use this for tax purposes." />,
};

export const Disabled: Story = {
  render: () => <SelectDemo label="Country" disabled />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 300 }}>
      <Select options={countryOptions} size="sm" placeholder="Small" value="" onChange={() => {}} />
      <Select options={countryOptions} size="md" placeholder="Medium" value="" onChange={() => {}} />
      <Select options={countryOptions} size="lg" placeholder="Large" value="" onChange={() => {}} />
    </div>
  ),
};

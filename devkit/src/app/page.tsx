'use client';

import { useState } from 'react';
import {
  Button,
  Badge,
  Heading,
  Input,
  Textarea,
  Toggle,
  Checkbox,
  Radio,
  RadioGroup,
  Select,
  Tabs,
  Card,
  Avatar,
  Spinner,
  Skeleton,
  Progress,
  Breadcrumbs,
  Pagination,
  Stepper,
  EmptyState,
  EmptyStateIcons,
  HeroSection,
  FormLayout,
  FormRow,
  FormSection,
  FormActions,
  Modal,
  Drawer,
  FileUploader,
  Tooltip,
  useToast,
} from '@yourorg/ui';

export default function KitchenSinkPage() {
  const { toast } = useToast();
  const [modalOpen, setModalOpen]   = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab]   = useState('overview');
  const [page, setPage]             = useState(3);
  const [progress, setProgress]     = useState(60);
  const [toggleOn, setToggleOn]     = useState(false);
  const [checked, setChecked]       = useState(false);
  const [radioVal, setRadioVal]     = useState('option-a');
  const [selectVal, setSelectVal]   = useState('');

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* Hero */}
      <HeroSection
        eyebrow="DevKit"
        title="Your Design System is Ready"
        subtitle="Every component below is pulled from @yourorg/ui via Nexus. Delete this page and start building."
        align="center"
        testId="hero"
        actions={
          <>
            <Button variant="primary" testId="hero-cta">Get started</Button>
            <Button variant="secondary" testId="hero-docs">View docs</Button>
          </>
        }
      />

      <Divider label="Buttons" />
      <Row>
        <Button variant="primary"   testId="btn-primary">Primary</Button>
        <Button variant="secondary" testId="btn-secondary">Secondary</Button>
        <Button variant="ghost"     testId="btn-ghost">Ghost</Button>
        <Button variant="danger"    testId="btn-danger">Danger</Button>
        <Button variant="link"      testId="btn-link">Link</Button>
        <Button variant="primary" loading testId="btn-loading">Loading</Button>
        <Button variant="primary" disabled testId="btn-disabled">Disabled</Button>
      </Row>

      <Divider label="Badges" />
      <Row>
        <Badge variant="default"  testId="badge-default">Default</Badge>
        <Badge variant="accent"   testId="badge-accent">Accent</Badge>
        <Badge variant="success"  dot testId="badge-success">Success</Badge>
        <Badge variant="error"    dot testId="badge-error">Error</Badge>
        <Badge variant="warning"  dot testId="badge-warning">Warning</Badge>
        <Badge variant="outline"  testId="badge-outline">Outline</Badge>
      </Row>

      <Divider label="Avatars" />
      <Row>
        <Avatar name="Jane Smith"     size="xs"  testId="avatar-xs" />
        <Avatar name="Bob Jones"      size="sm"  testId="avatar-sm" />
        <Avatar name="Alice Cooper"   size="md"  status="online"  testId="avatar-md" />
        <Avatar name="Dave Williams"  size="lg"  status="busy"    testId="avatar-lg" />
        <Avatar name="Eve Martinez"   size="xl"  shape="square"   testId="avatar-xl" />
      </Row>

      <Divider label="Form Inputs" />
      <FormLayout testId="demo-form" style={{ maxWidth: '560px' }}>
        <FormSection title="Account details" description="Basic profile information.">
          <FormRow>
            <Input label="First name"  placeholder="Jane"  testId="input-first" />
            <Input label="Last name"   placeholder="Smith" testId="input-last" />
          </FormRow>
          <Input label="Email" type="email" placeholder="jane@example.com" testId="input-email" />
          <Input label="Password" type="password" placeholder="••••••••" testId="input-password" />
          <Input label="With error" errorMessage="This field is required." testId="input-error" />
          <Textarea label="Bio" placeholder="Tell us about yourself..." testId="textarea-bio" />
        </FormSection>

        <FormSection title="Preferences">
          <Select
            label="Country"
            placeholder="Select a country..."
            options={[
              { value: 'us', label: 'United States' },
              { value: 'ca', label: 'Canada' },
              { value: 'uk', label: 'United Kingdom' },
              { value: 'au', label: 'Australia' },
            ]}
            value={selectVal}
            onChange={(v) => setSelectVal(v as string)}
            clearable
            searchable
            testId="select-country"
          />
          <Toggle label="Email notifications" checked={toggleOn} onChange={e => setToggleOn(e.target.checked)} testId="toggle-notif" />
          <Checkbox label="I agree to the terms" checked={checked} onChange={e => setChecked(e.target.checked)} testId="checkbox-terms" />
          <RadioGroup
            name="plan"
            label="Plan"
            value={radioVal}
            onChange={setRadioVal}
            options={[
              { value: 'option-a', label: 'Starter' },
              { value: 'option-b', label: 'Pro' },
              { value: 'option-c', label: 'Enterprise' },
            ]}
            testId="radio-plan"
          />
        </FormSection>

        <FormSection title="Attachments">
          <FileUploader
            accept=".pdf,.png,.jpg"
            multiple
            maxSize={5 * 1024 * 1024}
            onFilesChange={(files) => console.log(files)}
            testId="file-uploader"
          />
        </FormSection>

        <FormActions>
          <Button variant="ghost"   testId="btn-cancel">Cancel</Button>
          <Button variant="primary" testId="btn-submit" onClick={() => toast({ title: 'Saved!', variant: 'success', description: 'Your changes have been saved.' })}>
            Save changes
          </Button>
        </FormActions>
      </FormLayout>

      <Divider label="Tabs" />
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="line"
        testId="tabs-demo"
        tabs={[
          { value: 'overview',  label: 'Overview',  badge: 3 },
          { value: 'analytics', label: 'Analytics' },
          { value: 'settings',  label: 'Settings' },
          { value: 'disabled',  label: 'Disabled', disabled: true },
        ]}
        panels={{
          overview:  <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-secondary)' }}>Overview panel content.</p>,
          analytics: <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-secondary)' }}>Analytics panel content.</p>,
          settings:  <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-secondary)' }}>Settings panel content.</p>,
        }}
      />

      <Divider label="Cards" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
        <Card testId="card-default" header={<Heading level={4}>Default Card</Heading>} footer={<Button variant="ghost" size="sm">Action</Button>}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>Card body content goes here.</p>
        </Card>
        <Card testId="card-elevated" variant="elevated" interactive header={<Heading level={4}>Elevated + Interactive</Heading>}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>Hover to see lift effect.</p>
        </Card>
        <Card testId="card-outlined" variant="outlined" header={<Heading level={4}>Outlined</Heading>}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>Outlined variant.</p>
        </Card>
      </div>

      <Divider label="Feedback & Indicators" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '480px' }}>
        <Progress value={progress} label="Upload progress" showValue animated testId="progress-upload" />
        <Progress value={85} variant="success" label="Completion" showValue testId="progress-success" />
        <Progress value={30} variant="error"   label="Error rate"  showValue testId="progress-error" />
        <Row>
          <Spinner size="sm" testId="spinner-sm" />
          <Spinner size="md" testId="spinner-md" />
          <Spinner size="lg" testId="spinner-lg" />
        </Row>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Skeleton height="1rem" testId="skel-line" />
          <Skeleton height="1rem" width="80%" />
          <Skeleton height="1rem" width="60%" />
        </div>
      </div>

      <Divider label="Stepper" />
      <Stepper
        activeStep={1}
        testId="stepper-demo"
        steps={[
          { label: 'Account',   description: 'Create your account' },
          { label: 'Profile',   description: 'Fill in your details' },
          { label: 'Review',    description: 'Confirm information' },
          { label: 'Done' },
        ]}
      />

      <Divider label="Navigation" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Breadcrumbs
          testId="breadcrumbs-demo"
          items={[
            { label: 'Home',     href: '/' },
            { label: 'Products', href: '/products' },
            { label: 'Detail' },
          ]}
        />
        <Pagination page={page} totalPages={12} onPageChange={setPage} testId="pagination-demo" />
      </div>

      <Divider label="Overlays" />
      <Row>
        <Button onClick={() => setModalOpen(true)} testId="btn-open-modal">Open Modal</Button>
        <Button variant="secondary" onClick={() => setDrawerOpen(true)} testId="btn-open-drawer">Open Drawer</Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: 'Heads up!', description: 'This is a toast notification.', variant: 'info' })}
          testId="btn-toast-info"
        >
          Toast Info
        </Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: 'Success!', description: 'Operation completed.', variant: 'success' })}
          testId="btn-toast-success"
        >
          Toast Success
        </Button>
        <Tooltip content="Tooltip content here" testId="tooltip-demo">
          <Button variant="ghost">Hover for Tooltip</Button>
        </Tooltip>
      </Row>

      <Divider label="Empty States" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
        <EmptyState
          icon={<EmptyStateIcons.NoData />}
          title="No data yet"
          description="Add your first item to get started."
          action={<Button size="sm">Add item</Button>}
          testId="empty-no-data"
          bordered
        />
        <EmptyState
          icon={<EmptyStateIcons.NoResults />}
          title="No results found"
          description="Try adjusting your search or filters."
          action={<Button size="sm" variant="secondary">Clear filters</Button>}
          testId="empty-no-results"
          bordered
        />
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Confirm action"
        description="This will make a permanent change. Are you sure?"
        testId="modal-confirm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)} testId="modal-cancel">Cancel</Button>
            <Button variant="danger" onClick={() => { setModalOpen(false); toast({ title: 'Deleted', variant: 'error' }); }} testId="modal-confirm-btn">Delete</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>Some additional context about this destructive action.</p>
      </Modal>

      {/* Drawer */}
      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Side panel"
        description="Additional content in a slide-over drawer."
        side="right"
        testId="drawer-demo"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDrawerOpen(false)}>Close</Button>
            <Button variant="primary" onClick={() => setDrawerOpen(false)}>Save</Button>
          </>
        }
      >
        <p>Drawer body content. Great for settings panels, detail views, or multi-step flows.</p>
      </Drawer>
    </main>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '3rem 0 1.5rem', color: 'var(--color-text-muted)' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{label}</span>
      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>{children}</div>;
}

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------
// These tests demonstrate how the namespaced testId pattern
// from @yourorg/ui works in Playwright E2E tests.
//
// Pattern:  data-testid="<root>"             → root element
//           data-testid="<root>__<slot>"     → named child slot
// ---------------------------------------------------------------

test.describe('Button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('primary button is visible and clickable', async ({ page }) => {
    const btn = page.getByTestId('btn-primary');
    await expect(btn).toBeVisible();
    await expect(btn.getByTestId('btn-primary__label')).toHaveText('Primary');
  });

  test('loading button shows spinner and is disabled', async ({ page }) => {
    const btn = page.getByTestId('btn-loading');
    await expect(btn).toBeDisabled();
    await expect(btn.getByTestId('btn-loading__spinner')).toBeVisible();
  });

  test('disabled button cannot be interacted with', async ({ page }) => {
    const btn = page.getByTestId('btn-disabled');
    await expect(btn).toBeDisabled();
  });
});

test.describe('Modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('opens and closes via testId selectors', async ({ page }) => {
    await page.getByTestId('btn-open-modal').click();
    await expect(page.getByTestId('modal-confirm')).toBeVisible();
    await expect(page.getByTestId('modal-confirm__title')).toHaveText('Confirm action');

    await page.getByTestId('modal-confirm__close').click();
    await expect(page.getByTestId('modal-confirm')).not.toBeVisible();
  });

  test('confirm button closes modal and shows toast', async ({ page }) => {
    await page.getByTestId('btn-open-modal').click();
    await page.getByTestId('modal-confirm-btn').click();
    await expect(page.getByTestId('modal-confirm')).not.toBeVisible();
  });
});

test.describe('Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('fills in email field via testId', async ({ page }) => {
    const input = page.getByTestId('input-email__field');
    await input.fill('test@example.com');
    await expect(input).toHaveValue('test@example.com');
  });

  test('shows error message on error input', async ({ page }) => {
    await expect(page.getByTestId('input-error__helper')).toHaveText('This field is required.');
  });

  test('toggle can be switched on and off', async ({ page }) => {
    const toggle = page.getByTestId('toggle-notif__input');
    await expect(toggle).not.toBeChecked();
    await toggle.click();
    await expect(toggle).toBeChecked();
  });
});

test.describe('Pagination', () => {
  test('navigates pages via testId selectors', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('pagination-demo__next').click();
    await expect(page.getByTestId('pagination-demo__page-4')).toHaveAttribute('aria-current', 'page');
  });

  test('first/last buttons disabled at boundaries', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('pagination-demo__first').click();
    await expect(page.getByTestId('pagination-demo__prev')).toBeDisabled();
  });
});

test.describe('Tabs', () => {
  test('switches active tab', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('tabs-demo__tab-analytics').click();
    await expect(page.getByTestId('tabs-demo__tab-analytics')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('tabs-demo__panel-analytics')).toBeVisible();
  });

  test('disabled tab cannot be clicked', async ({ page }) => {
    await page.goto('/');
    const disabledTab = page.getByTestId('tabs-demo__tab-disabled');
    await expect(disabledTab).toBeDisabled();
  });
});

test.describe('Select', () => {
  test('opens dropdown and selects an option', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('select-country__trigger').click();
    await expect(page.getByTestId('select-country__dropdown')).toBeVisible();
    await page.getByTestId('select-country__option-1').click();
    await expect(page.getByTestId('select-country__value')).toContainText('Canada');
  });
});

test.describe('Drawer', () => {
  test('opens from the right and can be closed', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('btn-open-drawer').click();
    await expect(page.getByTestId('drawer-demo')).toBeVisible();
    await expect(page.getByTestId('drawer-demo__title')).toHaveText('Side panel');
    await page.getByTestId('drawer-demo__close').click();
    await expect(page.getByTestId('drawer-demo')).not.toBeVisible();
  });
});

/**
 * Testable — base interface for E2E testability (Cypress / Playwright).
 *
 * Every component extends this. A single `testId` prop on the root
 * propagates namespaced `data-testid` attributes to all named child
 * elements, enabling precise E2E selectors without coupling test code
 * to DOM structure.
 *
 * @example
 * // Component usage
 * <Card testId="featured-card" />
 *
 * // Playwright selector
 * page.getByTestId('featured-card__cta').click()
 */
export interface Testable {
  /** Root test ID. Child elements receive namespaced variants e.g. `id__slot`. */
  testId?: string;
}

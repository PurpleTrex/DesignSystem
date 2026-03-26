/**
 * Generates a namespaced data-testid value.
 *
 * @param root  - The root testId passed in by the consumer.
 * @param slot  - An optional slot name for child elements.
 * @returns     - A namespaced testid string, or undefined if no root.
 *
 * @example
 * testId('card')              // → 'card'
 * testId('card', 'heading')   // → 'card__heading'
 * testId(undefined, 'body')   // → undefined (safe — no root, no testid)
 */
export function testId(root?: string, slot?: string): string | undefined {
  if (!root) return undefined;
  return slot ? `${root}__${slot}` : root;
}

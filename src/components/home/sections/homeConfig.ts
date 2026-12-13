export interface BeforeAfterPair {
  before: string;
  after: string;
  /** descriptions of the real photographs (BG/EN) */
  beforeAlt: { bg: string; en: string };
  afterAlt: { bg: string; en: string };
}

/**
 * Section 08 before/after is OFF by default (owner decision): it may only be enabled with REAL
 * before/after photographs of a completed Renovivo project, with permission to publish.
 * To enable: set `showBeforeAfter: true` and add at least one pair below.
 */
export const homeConfig: { showBeforeAfter: boolean; beforeAfter: BeforeAfterPair[] } = {
  showBeforeAfter: false,
  beforeAfter: [],
};

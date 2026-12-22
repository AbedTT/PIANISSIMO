// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { newScore } from '../model/score';
import { buildPrintPages, PRINT_SCALE_BY_BARS } from './print';

describe('print layout', () => {
  it('keeps automatic print systems capped at six measures', () => {
    const score = newScore({ measures: 12, staves: [{ clef: 'treble' }] });
    score.print = { pageSize: 'a4', scale: PRINT_SCALE_BY_BARS[6] };

    const systems = buildPrintPages(score).flatMap((page) => Array.from(page.querySelectorAll('svg')));

    expect(systems).toHaveLength(2);
  });

  it.each([3, 4, 5, 6] as const)('uses the selected %i-bar limit', (barsPerLine) => {
    const score = newScore({ measures: 12, staves: [{ clef: 'treble' }] });
    score.print = { pageSize: 'a4', scale: PRINT_SCALE_BY_BARS[barsPerLine], barsPerLine };

    const systems = buildPrintPages(score).flatMap((page) => Array.from(page.querySelectorAll('svg')));

    expect(systems).toHaveLength(Math.ceil(score.measures.length / barsPerLine));
  });
});

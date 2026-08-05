/** Maps a list index to the repeating stagger delay used by `Reveal`, cycling every `period` items. */
export function cycleDelay(index: number, period: 3 | 4 = 4): 1 | 2 | 3 | undefined {
  const m = index % period;
  return m === 0 ? undefined : (m as 1 | 2 | 3);
}

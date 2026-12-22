import { useState } from "react";

export type DemoSelection<T> = {
  index: number;
  selected: T | undefined;
  select: (index: number) => void;
};

export function useDemoSelection<T>(
  items: readonly T[],
  initialIndex = 0,
  onSelect?: (item: T, index: number) => void,
): DemoSelection<T> {
  const [index, setIndex] = useState(initialIndex);
  function select(nextIndex: number) {
    if (
      !Number.isInteger(nextIndex) ||
      nextIndex < 0 ||
      nextIndex >= items.length
    )
      return;
    setIndex(nextIndex);
    onSelect?.(items[nextIndex], nextIndex);
  }
  return { index, selected: items[index], select };
}

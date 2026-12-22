# Demo selection state

## Introduction

`useDemoSelection` shares the index-based selection behavior used by tabs and
navigation rails while leaving each demo free to render its own controls and
theme.

## Anatomy

- Stores the selected item index.
- Returns the selected item and a `select(index)` action.
- Calls the optional `onSelect` callback only for valid indices.
- Rejects out-of-range and non-integer selections without changing state.

## Props

| Argument       | Definition                                                   |
| -------------- | ------------------------------------------------------------ |
| `items`        | Readonly ordered list of values to select.                   |
| `initialIndex` | Initial selected index. Defaults to `0`.                     |
| `onSelect`     | Optional callback receiving the selected item and its index. |

## Actions

| Action          | Meaning                                                                              |
| --------------- | ------------------------------------------------------------------------------------ |
| `select(index)` | Selects a valid item and calls `onSelect(item, index)`. Invalid indices are ignored. |

## Returned values

| Value      | Meaning                                                               |
| ---------- | --------------------------------------------------------------------- |
| `index`    | Current selected index.                                               |
| `selected` | Current item, or `undefined` if the initial index is not in the list. |
| `select`   | Selection action described above.                                     |

## Usage examples

### Default item with a callback

```tsx
const items = ["Home", "Explore", "Saved"] as const;
const { index, selected, select } = useDemoSelection(items, 0, (item) =>
  onChange?.(item),
);
```

### Start on a non-first item

```tsx
const { index, select } = useDemoSelection(["Day", "Dusk", "Night"], 1);
```

### Drive controls and use the selected value

```tsx
{
  items.map((item, i) => (
    <button key={item} aria-pressed={i === index} onClick={() => select(i)}>
      {item}
    </button>
  ));
}
<p>Selected: {selected}</p>;
```

The examples cover initial-index and callback props, selected values, and
selection actions.

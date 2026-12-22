# Header menu toggle

## Introduction

`HeaderMenuToggle` is a semantic, accessible menu trigger shared by compact
demo headers. It renders a button, publishes its expanded state, and delegates
open/close behavior to its caller.

## Anatomy

- A native `button` with `type="button"`.
- Caller-defined icon/label content.
- `aria-expanded` and optional `aria-controls` state.
- Caller-provided click handler and optional forwarded button ref.

## Props

| Prop        | Definition                                                        |
| ----------- | ----------------------------------------------------------------- |
| `open`      | Current expanded state, reflected in `aria-expanded`.             |
| `onToggle`  | Callback invoked when the button is activated.                    |
| `label`     | Accessible name set as `aria-label`.                              |
| `children`  | Visible button content, typically a menu label and icon.          |
| `className` | Optional class applied to the native button.                      |
| `buttonRef` | Optional ref to the native button.                                |
| `controls`  | Optional ID of the controlled menu, reflected in `aria-controls`. |

## Actions

| Action          | Meaning                                                      |
| --------------- | ------------------------------------------------------------ |
| Activate button | Calls `onToggle`; caller owns menu state and close behavior. |

## Usage examples

### Basic open/close control

```tsx
<HeaderMenuToggle open={open} onToggle={() => setOpen(!open)} label="Site menu">
  {open ? "Close" : "Menu"}
</HeaderMenuToggle>
```

### Include icons, controlled navigation and a focus ref

```tsx
<HeaderMenuToggle
  open={open}
  onToggle={closeOrOpen}
  label="Chapter menu"
  controls="chapter-links"
  buttonRef={triggerRef}
>
  {open ? <X /> : <Menu />}
</HeaderMenuToggle>
```

Both examples cover all props and the button action.

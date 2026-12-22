# DemoFormCard

## Introduction

`DemoFormCard` is the shared outer card wrapper for form-style demos. It keeps
the established `box` styling hook while allowing each demo to add its own
classes and theme.

## Anatomy

- A native `div` with the base class `box`.
- Caller-provided classes are appended to the base class.
- Standard div attributes and children are forwarded.

## Props

| Prop                 | Definition                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `children`           | Content rendered inside the card.                                                        |
| `className`          | Optional extra classes, appended to `box`.                                               |
| Other div attributes | Standard `HTMLAttributes<HTMLDivElement>`, including `id`, `aria-*`, and event handlers. |

## Actions

No actions are built in. Native event handlers passed as props are forwarded to
the card element.

## Usage examples

### Basic card

```tsx
<DemoFormCard>
  <h2>Reset password</h2>
  ...
</DemoFormCard>
```

### Add layout classes and a native event handler

```tsx
<DemoFormCard className="stack account-card" onClick={trackCardClick}>
  ...
</DemoFormCard>
```

# DemoFormStack

## Introduction

`DemoFormStack` is a vertical content wrapper used by multi-step forms and
confirmation states. It preserves the `stack` class used by existing demos.

## Anatomy

- A native `div` with the base class `stack`.
- Caller-provided classes are appended to the base class.
- Children and standard div attributes are forwarded.

## Props

| Prop                 | Definition                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `children`           | Content rendered in the stack.                                                           |
| `className`          | Optional extra classes, appended to `stack`.                                             |
| Other div attributes | Standard `HTMLAttributes<HTMLDivElement>`, including `id`, `aria-*`, and event handlers. |

## Actions

No actions are built in. Native event handlers passed as props are forwarded to
the wrapper.

## Usage examples

### Basic stack

```tsx
<DemoFormStack>
  <h2>Create account</h2>
  <input aria-label="Name" />
</DemoFormStack>
```

### Add layout classes and a native event handler

```tsx
<DemoFormStack className="confirmation" onAnimationEnd={handleAnimationEnd}>
  <p role="status">Account ready</p>
</DemoFormStack>
```

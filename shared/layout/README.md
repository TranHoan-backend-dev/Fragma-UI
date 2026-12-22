# Demo frame

## Introduction

`DemoFrame` provides the shared size-container boundary used by responsive,
isolated demos. It keeps the established root layout defaults in one place;
additional root styles can still be passed through `style` or CSS classes.

## Anatomy

- A single `div.fg-demo-frame` root.
- Caller-provided classes are appended to the shared class.
- Root layout defaults can be overridden with the `style` prop.
- Standard `HTMLAttributes<HTMLDivElement>` are forwarded to the root.

## Props

| Prop                | Definition                                                               |
| ------------------- | ------------------------------------------------------------------------ |
| `className`         | Optional extra class names, appended to `fg-demo-frame`.                 |
| `style`             | Optional inline styles merged over the shared root defaults.             |
| HTML div attributes | Standard attributes such as `id`, `title`, `aria-*`, and event handlers. |

## Actions

The frame has no interactive actions. DOM events passed as HTML div attributes
are forwarded to the root.

## Usage examples

### Default responsive frame

```tsx
<DemoFrame className="fg-example">
  <div className="scene">...</div>
</DemoFrame>
```

### Override a default and attach an event

```tsx
<DemoFrame
  className="fg-example"
  style={{ minHeight: 180 }}
  onPointerEnter={() => setHovered(true)}
>
  ...
</DemoFrame>
```

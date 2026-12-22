# DemoFormField

## Introduction

`DemoFormField` provides the semantic label wrapper shared by demo forms. It
retains the established `field` class hook, so individual screens can continue
to define their own field visuals.

## Anatomy

- A native `<label>` with the base class `field`.
- Caller-provided classes are appended.
- Nested controls remain associated with the label.

## Props

| Prop                   | Definition                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `children`             | Label text and/or nested form controls.                                                              |
| `className`            | Optional extra classes, appended to `field`.                                                         |
| Other label attributes | Standard `LabelHTMLAttributes<HTMLLabelElement>`, including `htmlFor`, `aria-*`, and event handlers. |

## Actions

There are no component-specific actions. Clicking the label follows native
label behavior and focuses its associated nested or referenced form control.
Native event handlers are forwarded to the label.

## Usage examples

### Label with a nested input

```tsx
<DemoFormField>
  Email
  <input type="email" required />
</DemoFormField>
```

### Add a class and input handler

```tsx
<DemoFormField className="email-field">
  Email
  <input value={email} onChange={(event) => setEmail(event.target.value)} />
</DemoFormField>
```

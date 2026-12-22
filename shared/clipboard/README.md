# Clipboard hook

## Introduction

`useClipboard` centralizes copy-to-clipboard state for demo buttons. It reports
success or failure, can reset the status after a timeout, and optionally falls
back to a browser prompt.

## Anatomy

- Accepts text or a function that resolves text when copy is requested.
- Exposes `status`, `copy()`, and `reset()`.
- On clipboard errors, either reports `error` or uses the optional prompt
  fallback.
- Automatically returns to `idle` after `resetAfter` milliseconds when the
  timeout is positive.

## Props

| Argument         | Definition                                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| `value`          | String to copy, or a zero-argument function returning the string.                                                    |
| `resetAfter`     | Milliseconds before status returns to `idle`. Defaults to `2300`; values `<= 0` disable automatic reset.             |
| `fallbackPrompt` | If true, opens `window.prompt` when clipboard access fails and reports success after prompting. Defaults to `false`. |

## Actions

| Action    | Meaning                                                                        |
| --------- | ------------------------------------------------------------------------------ |
| `copy()`  | Attempts to write the value and resolves `true` on success, otherwise `false`. |
| `reset()` | Immediately changes status to `idle`.                                          |

## Returned status

| Status   | Meaning                                           |
| -------- | ------------------------------------------------- |
| `idle`   | No current copy result.                           |
| `copied` | The write completed or prompt fallback was shown. |
| `error`  | Clipboard write failed with no prompt fallback.   |

## Usage examples

### Copy a fixed URL with timed feedback

```tsx
const { status, copy } = useClipboard(url)
<button onClick={copy}>{status === "copied" ? "Copied" : "Copy link"}</button>
```

### Resolve the current URL at click time and prompt on failure

```tsx
const { status, copy, reset } = useClipboard(() => window.location.href, {
  fallbackPrompt: true,
  resetAfter: 1800,
});
```

### Disable automatic status reset

```tsx
const { status, copy } = useClipboard(text, { resetAfter: 0 });
```

These examples cover every option and both exposed actions.

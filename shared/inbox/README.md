# Inbox header

## Introduction

`InboxHeader` shares the common title/count/action row used by inbox demos. The
caller supplies any filter, undo, or other action as children.

## Anatomy

- A `div.fg-shared-inbox-header` wrapper.
- A strong title, with an optional count appended as ` · count`.
- Optional action content rendered after the title.

## Props

| Prop        | Definition                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `title`     | Inbox heading content; text, icons, or other React nodes are supported.    |
| `count`     | Optional numeric count appended to the title. A count of `0` is displayed. |
| `children`  | Optional action controls.                                                  |
| `className` | Optional class appended to the shared wrapper class.                       |

## Actions

The header itself has no built-in actions. Child controls retain their supplied
behavior and are rendered unchanged.

## Usage examples

### Count and undo action

```tsx
<InboxHeader title="Inbox" count={unreadCount}>
  <button onClick={undo}>Undo</button>
</InboxHeader>
```

### Unread filter with a zero count

```tsx
<InboxHeader title="Mailroom" count={0} className="spread">
  <button aria-pressed={unreadOnly} onClick={() => setUnreadOnly(!unreadOnly)}>
    Unread
  </button>
</InboxHeader>
```

The examples cover all props and demonstrate that actions remain caller-owned.

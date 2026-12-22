# Footer links

## Introduction

`FooterLinks` renders a compact set of footer links with an optional copyright
label. It provides consistent link mapping while allowing each demo to style
the wrapper and link elements.

## Anatomy

- A `div.fg-shared-footer-links` wrapper.
- Optional `.fg-shared-footer-copyright` content.
- One native anchor for every configured link.

## Props

| Prop                      | Definition                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `links`                   | Readonly list of `FooterLink` objects.                                                                    |
| `className`               | Optional class appended to the shared wrapper class.                                                      |
| `copyright`               | Optional React content rendered before the links.                                                         |
| `FooterLink.label`        | Visible React content for the link.                                                                       |
| `FooterLink.href`         | Link destination.                                                                                         |
| `FooterLink.ariaLabel`    | Optional accessible name override.                                                                        |
| Other `FooterLink` fields | Standard anchor attributes except `children` and `href`, such as `target`, `rel`, `onClick`, and `title`. |

## Actions

Each rendered anchor performs its native navigation behavior. Any supplied
anchor event handler is forwarded to that anchor.

## Usage examples

### Privacy and terms links

```tsx
<FooterLinks
  copyright="© Echo"
  links={[
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
  ]}
/>
```

### Email link with attributes and localized labels

```tsx
<FooterLinks
  className="contact-links"
  links={[
    {
      label: "Email us",
      href: "mailto:hello@example.com",
      ariaLabel: "Email hello@example.com",
      title: "Contact",
    },
  ]}
/>
```

The examples exercise the optional props, link options, and native navigation
action.

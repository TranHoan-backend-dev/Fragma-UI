# OTP demo actions

## Introduction

`OtpDemoActions` is the shared action row for one-time-code demonstrations. It
keeps Play, Cancel, Restart, Resend, and optional manual verification behavior
consistent while leaving each demo's code-entry design and visual theme intact.

## Anatomy

- An `.actions11` wrapper containing the available actions.
- A primary `.go11` action that changes between Play demo, Cancel, and Restart.
- An optional `.verify11` action for demos that require manual verification.
- An optional `.resend11` action that resets the demo with its next sample.

The class names are retained for existing demo styles.

## Props

| Prop             | Definition                                                                     |
| ---------------- | ------------------------------------------------------------------------------ |
| `done`           | Whether the demo has succeeded; shows Restart instead of the active actions.   |
| `playing`        | Whether the demo animation is running; changes Play demo to Cancel.            |
| `reset`          | Callback invoked with no argument to reset, or `true` when Resend is selected. |
| `play`           | Callback that starts the demo playback.                                        |
| `onVerify`       | Optional manual verification callback. Omitting it hides Verify.               |
| `verifyDisabled` | Disables Verify while true. Defaults to `false`.                               |
| `showResend`     | Shows Resend while the demo is unfinished. Defaults to `true`.                 |

## Actions

| Action    | Meaning                                                         |
| --------- | --------------------------------------------------------------- |
| Play demo | Calls `play` to start the sample interaction.                   |
| Cancel    | Calls `reset()` to stop playback and return to the idle state.  |
| Restart   | Calls `reset()` after completion.                               |
| Resend    | Calls `reset(true)` to reset and request the next local sample. |
| Verify    | Calls `onVerify`; only rendered when that prop is supplied.     |

## Usage examples

### Play, cancel, restart, and resend

```tsx
<OtpDemoActions done={done} playing={playing} reset={reset} play={play} />
```

### Manual verification, disabled during playback

```tsx
<OtpDemoActions
  done={done}
  playing={playing}
  reset={reset}
  play={play}
  onVerify={check}
  verifyDisabled={playing}
/>
```

### Hide resend

```tsx
<OtpDemoActions
  done={done}
  playing={playing}
  reset={reset}
  play={play}
  showResend={false}
/>
```

`done` controls the completed state, `playing` controls the active playback
state, and each action above demonstrates the corresponding callback/optional
prop combination.

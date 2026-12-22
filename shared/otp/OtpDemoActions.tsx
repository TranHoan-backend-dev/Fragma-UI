import { Play, RefreshCw, RotateCcw } from "lucide-react";

export type OtpDemoActionsProps = {
  done: boolean;
  playing: boolean;
  reset: (resend?: boolean) => void;
  play: () => void;
  onVerify?: () => void;
  verifyDisabled?: boolean;
  showResend?: boolean;
};

export function OtpDemoActions({
  done,
  playing,
  reset,
  play,
  onVerify,
  verifyDisabled = false,
  showResend = true,
}: OtpDemoActionsProps) {
  return (
    <div className="actions11">
      {done ? (
        <button type="button" className="go11" onClick={() => reset()}>
          <RotateCcw />
          Restart
        </button>
      ) : (
        <>
          <button
            type="button"
            className="go11"
            onClick={playing ? () => reset() : play}
          >
            {playing ? (
              <>
                <RotateCcw />
                Cancel
              </>
            ) : (
              <>
                <Play fill="currentColor" />
                Play demo
              </>
            )}
          </button>
          {onVerify && (
            <button
              className="verify11"
              type="button"
              disabled={verifyDisabled}
              onClick={onVerify}
            >
              Verify
            </button>
          )}
          {showResend && (
            <button
              className="resend11"
              type="button"
              onClick={() => reset(true)}
              aria-label="Resend code"
            >
              <RefreshCw />
              Resend
            </button>
          )}
        </>
      )}
    </div>
  );
}

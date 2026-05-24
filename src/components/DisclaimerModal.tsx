import { useState } from "react";
import { Shield, CheckSquare, Square } from "lucide-react";
import type { UserRole } from "../types/user";

const USER_DISCLAIMER =
  "Bread & Butter is a budgeting and accountability app, not an investment adviser, brokerage, bank, or money transmitter. Your financial guide (and only your financial guide) will be able to see everything that you enter into the web app.";

const MODERATOR_DISCLAIMER_INTRO =
  "Bread & Butter is a budgeting and accountability app, not an investment adviser, brokerage, bank, or money transmitter. I am not permitted to share any information that users enter into Bread & Butter in any way, including to those in the users' direct family.";

const MODERATOR_SEC_CLAUSE =
  "I understand that I am strictly prohibited from giving users investment advice unless I am SEC certified to do so, and that doing so could result in serious legal consequences.";

interface Props {
  role: UserRole;
  onAccept: () => void;
}

export default function DisclaimerModal({ role, onAccept }: Props) {
  const [secChecked, setSecChecked] = useState(false);
  const canAccept = role === "user" || secChecked;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl w-full max-w-md p-6 animate-slide-up">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[var(--color-glow)] flex items-center justify-center">
            <Shield size={20} className="text-[var(--color-primary)]" />
          </div>
          <h2 className="text-lg font-bold text-[var(--color-text-heading)]">Before You Continue</h2>
        </div>

        {role === "user" ? (
          <p className="text-sm text-[var(--color-text)] leading-relaxed mb-6">
            {USER_DISCLAIMER}
          </p>
        ) : (
          <div className="space-y-4 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              {MODERATOR_DISCLAIMER_INTRO}
            </p>

            {/* Explicit checkbox acknowledgment for SEC clause */}
            <button
              onClick={() => setSecChecked((v) => !v)}
              className="w-full flex items-start gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-left cursor-pointer hover:border-[var(--color-primary)]/40 transition-colors"
            >
              <span className="mt-0.5 shrink-0">
                {secChecked
                  ? <CheckSquare size={18} className="text-[var(--color-primary)]" />
                  : <Square size={18} className="text-[var(--color-text-muted)]" />
                }
              </span>
              <span className="text-sm text-[var(--color-text)] leading-relaxed">
                {MODERATOR_SEC_CLAUSE}
              </span>
            </button>
          </div>
        )}

        <button
          onClick={onAccept}
          disabled={!canAccept}
          className="w-full py-3 rounded-lg bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-semibold hover:brightness-110 transition-all cursor-pointer border-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          I understand
        </button>

        {role === "moderator" && !secChecked && (
          <p className="text-xs text-[var(--color-text-muted)] text-center mt-2">
            Please check the box above to continue
          </p>
        )}
      </div>
    </div>
  );
}

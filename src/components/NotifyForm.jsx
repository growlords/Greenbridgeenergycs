import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NotifyForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setStatus('submitting');

    // Demo delay — replace with your waitlist endpoint (e.g. Formspree / Resend / API).
    await new Promise((resolve) => setTimeout(resolve, 650));

    try {
      const existing = JSON.parse(
        localStorage.getItem('gbe_waitlist_emails') || '[]'
      );
      if (!existing.includes(trimmed)) {
        localStorage.setItem(
          'gbe_waitlist_emails',
          JSON.stringify([...existing, trimmed])
        );
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-3 rounded-xl border border-[#B8D2C5] bg-[#E5EFEA] px-4 py-3.5 max-w-lg"
      >
        <CheckCircle2
          className="size-5 shrink-0 text-[#0F3F2E] mt-0.5"
          strokeWidth={1.75}
        />
        <div className="min-w-0 text-sm leading-relaxed text-[#14211B]">
          <p className="font-medium">You’re on the launch list.</p>
          <p className="text-[#4A5A52] break-words">
            We’ve recorded <span className="font-medium text-[#14211B] break-all">{email.trim()}</span>{' '}
            for launch day updates. Need something sooner?{' '}
            <a
              href="#query"
              className="font-medium text-[#0F3F2E] underline underline-offset-4 hover:text-[#0A2D20]"
            >
              Send a query
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="flex-1">
          <label htmlFor="launch-email" className="sr-only">
            Email address for launch notification
          </label>
          <input
            id="launch-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="you@domain.com"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'launch-email-error' : undefined}
            className={`w-full h-12 rounded-lg border bg-white px-4 text-base sm:text-[15px] text-[#14211B] placeholder:text-[#76847D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
              error
                ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20'
                : 'border-[#C5C0B3] hover:border-[#8B938E] focus:border-[#0F3F2E] focus:ring-[#0F3F2E]/15'
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="h-12 shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F3F2E] px-6 text-[15px] font-medium text-[#F7F6F1] transition-all duration-150 hover:bg-[#0A2D20] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
              <span>Saving…</span>
            </>
          ) : (
            <>
              <span>Notify Me</span>
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </>
          )}
        </button>
      </div>
      {error ? (
        <p
          id="launch-email-error"
          role="alert"
          className="mt-2 text-sm text-[#B42318]"
        >
          {error}
        </p>
      ) : (
        <p className="mt-2.5 text-xs text-[#5C6B63]">
          One email when our new website goes live. Zero spam.
        </p>
      )}
    </form>
  );
}

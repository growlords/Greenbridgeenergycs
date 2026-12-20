import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Handshake,
  HelpCircle,
  Home,
  Loader2,
  RotateCcw,
  Send,
} from 'lucide-react';

// Optional: set a live endpoint URL (e.g. Formspree, Web3Forms, or your API route)
// to send queries directly to email/CRM. Leave empty for local preview mode.
const FORM_ENDPOINT = '';

const QUERY_TYPES = [
  {
    id: 'residential',
    label: 'Home Solar',
    description: 'Rooftop & storage',
    icon: Home,
  },
  {
    id: 'commercial',
    label: 'Commercial',
    description: 'Business & farms',
    icon: Building2,
  },
  {
    id: 'partnership',
    label: 'Partnership',
    description: 'Trade & partners',
    icon: Handshake,
  },
  {
    id: 'general',
    label: 'General Query',
    description: 'General help',
    icon: HelpCircle,
  },
];

const BILL_RANGES = [
  'Prefer not to say',
  'Under $150 / month',
  '$150 – $350 / month',
  '$350 – $800 / month',
  '$800+ / month',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  queryType: 'residential',
  name: '',
  email: '',
  phone: '',
  location: '',
  monthlyBill: 'Prefer not to say',
  message: '',
};

function generateReferenceId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `GBE-2026-${random}`;
}

export default function QueryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const showBillField =
    form.queryType === 'residential' || form.queryType === 'commercial';

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    } else if (form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 7) {
        nextErrors.phone = 'Please enter a valid phone number or leave blank.';
      }
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please share your query or project details.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Please add a bit more detail (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`query-${firstKey}`);
      if (targetEl) targetEl.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      referenceId: generateReferenceId(),
      submittedAt: new Date().toISOString(),
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      message: form.message.trim(),
      monthlyBill: showBillField ? form.monthlyBill : 'N/A',
    };

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Could not send your query right now.');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 750));
      }

      try {
        const existing = JSON.parse(
          localStorage.getItem('gbe_submitted_queries') || '[]'
        );
        localStorage.setItem(
          'gbe_submitted_queries',
          JSON.stringify([payload, ...existing].slice(0, 20))
        );
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }

      setSubmittedRecord(payload);
    } catch {
      setSubmitError(
        'Something went wrong while submitting your query. Please try again or email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError('');
    setSubmittedRecord(null);
  };

  if (submittedRecord) {
    const selectedType = QUERY_TYPES.find(
      (t) => t.id === submittedRecord.queryType
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(20,33,27,0.04)] min-w-0"
      >
        <div className="inline-flex size-11 items-center justify-center rounded-full bg-[#E5EFEA] text-[#0F3F2E]">
          <CheckCircle2 className="size-6" strokeWidth={1.75} />
        </div>

        <h3 className="mt-5 font-display text-3xl sm:text-4xl tracking-[-0.01em] text-[#14211B]">
          Query received, {submittedRecord.name.split(' ')[0]}.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4A5A52] break-words">
          Thank you for reaching out to Green Bridge Energy. Our team typically
          replies within one business day to{' '}
          <span className="font-medium text-[#14211B] break-all">
            {submittedRecord.email}
          </span>
          .
        </p>

        <dl className="mt-7 divide-y divide-[#EFECE4] rounded-xl border border-[#DCD8CE] bg-[#FAF9F5] px-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
            <dt className="text-[#5C6B63]">Reference ID</dt>
            <dd className="font-mono text-xs font-semibold text-[#0F3F2E] tabular-nums">
              {submittedRecord.referenceId}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
            <dt className="text-[#5C6B63]">Topic</dt>
            <dd className="font-medium text-[#14211B]">
              {selectedType?.label || 'General Query'}
            </dd>
          </div>
          {submittedRecord.location ? (
            <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
              <dt className="text-[#5C6B63]">Location</dt>
              <dd className="font-medium text-[#14211B] break-words">
                {submittedRecord.location}
              </dd>
            </div>
          ) : null}
          <div className="py-3.5 text-sm">
            <dt className="text-[#5C6B63] mb-1">Your message</dt>
            <dd className="text-[#14211B] leading-relaxed whitespace-pre-wrap break-words">
              {submittedRecord.message}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-[#C5C0B3] bg-white px-5 h-11 text-sm font-medium text-[#14211B] transition-colors duration-150 hover:bg-[#EFECE4] hover:border-[#8B938E] cursor-pointer"
          >
            <RotateCcw className="size-4" strokeWidth={1.75} />
            <span>Send another query</span>
          </button>
          <span className="text-xs text-[#5C6B63]">
            Demo mode: saved locally in this browser until a backend endpoint is connected.
          </span>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(20,33,27,0.04)] min-w-0"
    >
      {/* Query type selector */}
      <fieldset className="mb-7">
        <legend className="text-sm font-medium text-[#14211B] mb-3">
          What is your query about?
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {QUERY_TYPES.map((type) => {
            const Icon = type.icon;
            const active = form.queryType === type.id;

            return (
              <label
                key={type.id}
                className={`relative min-w-0 flex flex-col gap-1.5 rounded-xl border p-3 sm:p-3.5 cursor-pointer transition-all duration-150 ${
                  active
                    ? 'border-[#0F3F2E] bg-[#E5EFEA]/70 text-[#0F3F2E]'
                    : 'border-[#DCD8CE] bg-[#FAF9F5] text-[#14211B] hover:border-[#9DA6A0] hover:bg-white'
                } focus-within:ring-2 focus-within:ring-[#0F3F2E] focus-within:ring-offset-1`}
              >
                <input
                  type="radio"
                  name="queryType"
                  value={type.id}
                  checked={active}
                  onChange={(e) => updateField('queryType', e.target.value)}
                  className="sr-only"
                />
                <Icon
                  className={`size-4 ${active ? 'text-[#0F3F2E]' : 'text-[#5C6B63]'}`}
                  strokeWidth={1.75}
                />
                <span className="text-[12.5px] sm:text-[13px] font-semibold leading-tight mt-1 break-words">
                  {type.label}
                </span>
                <span className="text-[11px] leading-snug text-[#5C6B63] break-words">
                  {type.description}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label
            htmlFor="query-name"
            className="block text-sm font-medium text-[#14211B] mb-1.5"
          >
            Full Name <span className="text-[#8E5306]">*</span>
          </label>
          <input
            id="query-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'query-name-error' : undefined}
            className={`w-full h-11 rounded-lg border bg-white px-3.5 text-base sm:text-[15px] text-[#14211B] placeholder:text-[#76847D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
              errors.name
                ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20'
                : 'border-[#C5C0B3] hover:border-[#8B938E] focus:border-[#0F3F2E] focus:ring-[#0F3F2E]/15'
            }`}
          />
          {errors.name && (
            <p
              id="query-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#B42318]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="query-email"
            className="block text-sm font-medium text-[#14211B] mb-1.5"
          >
            Email Address <span className="text-[#8E5306]">*</span>
          </label>
          <input
            id="query-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="alex@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'query-email-error' : undefined}
            className={`w-full h-11 rounded-lg border bg-white px-3.5 text-base sm:text-[15px] text-[#14211B] placeholder:text-[#76847D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20'
                : 'border-[#C5C0B3] hover:border-[#8B938E] focus:border-[#0F3F2E] focus:ring-[#0F3F2E]/15'
            }`}
          />
          {errors.email && (
            <p
              id="query-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#B42318]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Phone & Location */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label
            htmlFor="query-phone"
            className="block text-sm font-medium text-[#14211B] mb-1.5"
          >
            Phone Number{' '}
            <span className="font-normal text-[#5C6B63]">(optional)</span>
          </label>
          <input
            id="query-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+1 (555) 012-3456"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'query-phone-error' : undefined}
            className={`w-full h-11 rounded-lg border bg-white px-3.5 text-base sm:text-[15px] text-[#14211B] placeholder:text-[#76847D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
              errors.phone
                ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20'
                : 'border-[#C5C0B3] hover:border-[#8B938E] focus:border-[#0F3F2E] focus:ring-[#0F3F2E]/15'
            }`}
          />
          {errors.phone && (
            <p
              id="query-phone-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#B42318]"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="query-location"
            className="block text-sm font-medium text-[#14211B] mb-1.5"
          >
            City or Postal Code{' '}
            <span className="font-normal text-[#5C6B63]">(optional)</span>
          </label>
          <input
            id="query-location"
            name="location"
            type="text"
            autoComplete="address-level2"
            value={form.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g. Austin, TX or 78701"
            className="w-full h-11 rounded-lg border border-[#C5C0B3] bg-white px-3.5 text-base sm:text-[15px] text-[#14211B] placeholder:text-[#76847D] transition-colors duration-150 hover:border-[#8B938E] focus:border-[#0F3F2E] focus:outline-none focus:ring-2 focus:ring-[#0F3F2E]/15"
          />
        </div>
      </div>

      {/* Optional bill range for solar inquiries */}
      {showBillField && (
        <div className="mb-5">
          <label
            htmlFor="query-bill"
            className="block text-sm font-medium text-[#14211B] mb-1.5"
          >
            Approximate Monthly Electricity Bill{' '}
            <span className="font-normal text-[#5C6B63]">(optional)</span>
          </label>
          <div className="relative">
            <select
              id="query-bill"
              name="monthlyBill"
              value={form.monthlyBill}
              onChange={(e) => updateField('monthlyBill', e.target.value)}
              className="w-full h-11 appearance-none rounded-lg border border-[#C5C0B3] bg-white pl-3.5 pr-10 text-base sm:text-[15px] text-[#14211B] transition-colors duration-150 hover:border-[#8B938E] focus:border-[#0F3F2E] focus:outline-none focus:ring-2 focus:ring-[#0F3F2E]/15 cursor-pointer"
            >
              {BILL_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#5C6B63]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {/* Message */}
      <div className="mb-6">
        <label
          htmlFor="query-message"
          className="block text-sm font-medium text-[#14211B] mb-1.5"
        >
          Your Query <span className="text-[#8E5306]">*</span>
        </label>
        <textarea
          id="query-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell us about your roof, property, timeline, or any question you have about solar…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'query-message-error' : 'query-message-hint'
          }
          className={`w-full rounded-lg border bg-white px-3.5 py-3 text-base sm:text-[15px] leading-relaxed text-[#14211B] placeholder:text-[#76847D] resize-y min-h-[120px] transition-colors duration-150 focus:outline-none focus:ring-2 ${
            errors.message
              ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20'
              : 'border-[#C5C0B3] hover:border-[#8B938E] focus:border-[#0F3F2E] focus:ring-[#0F3F2E]/15'
          }`}
        />
        {errors.message ? (
          <p
            id="query-message-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#B42318]"
          >
            {errors.message}
          </p>
        ) : (
          <p id="query-message-hint" className="mt-1.5 text-xs text-[#5C6B63]">
            Include any details about roof size, backup power goals, or commercial requirements.
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-[#F3B6B1] bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
        >
          {submitError}
        </div>
      )}

      {/* Submit row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F3F2E] px-7 text-[15px] font-medium text-[#F7F6F1] transition-all duration-150 hover:bg-[#0A2D20] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
              <span>Sending query…</span>
            </>
          ) : (
            <>
              <span>Send Query</span>
              <Send className="size-4" strokeWidth={1.75} />
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-[#5C6B63]">
          We only use your contact details to respond to this inquiry.
        </p>
      </div>
    </form>
  );
}

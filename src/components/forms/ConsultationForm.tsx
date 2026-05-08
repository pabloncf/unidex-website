import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

type FormData = {
  engagementType: string;
  industry: string;
  companyName: string;
  teamSize: string;
  currentTools: string;
  primaryPain: string;
  targetOutcome: string;
  timeline: string;
  budget: string;
  contactName: string;
  email: string;
  notes: string;
};

const INITIAL: FormData = {
  engagementType: "Workflow automation",
  industry: "",
  companyName: "",
  teamSize: "",
  currentTools: "",
  primaryPain: "",
  targetOutcome: "",
  timeline: "",
  budget: "",
  contactName: "",
  email: "",
  notes: "",
};

const ENGAGEMENT_OPTIONS = [
  "Workflow automation",
  "Consulting and process design",
  "Data and AI systems",
  "Multi-workflow engagement",
] as const;

// ── Primitive field components ──────────────────────────────

const fieldClass =
  "w-full rounded-[1rem] border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-white/34 transition focus:border-[#bbffe8]/30 focus:bg-white/[0.07]";

type InputProps = {
  label: string;
  id: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
};

function InputField({ label, id, placeholder, value, onChange, type = "text", required = true }: InputProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-white/68">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={fieldClass}
        autoComplete={type === "email" ? "email" : undefined}
      />
    </div>
  );
}

type TextAreaProps = Omit<InputProps, "type"> & { rows?: number };

function TextAreaField({ label, id, placeholder, value, onChange, required = true, rows = 4 }: TextAreaProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-white/68">
        {label}
      </label>
      <textarea
        id={id}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${fieldClass} resize-none`}
      />
    </div>
  );
}

type SelectProps = {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
};

function SelectField({ label, id, value, onChange, options }: SelectProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-white/68">
        {label}
      </label>
      <select
        id={id}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[1rem] border border-white/10 bg-[#0d1419] px-4 py-3 text-sm text-white outline-none transition focus:border-[#bbffe8]/30"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

// ── Main form component ──────────────────────────────────────

type SubmissionFeedback = {
  submissionId: number | null;
  notificationStatus: "sent" | "failed";
};

export default function ConsultationForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const set = (field: keyof FormData) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const mutation = trpc.consultation.submit.useMutation({
    onSuccess: (result) => {
      setFeedback({
        submissionId: result.submissionId ?? null,
        notificationStatus: result.notificationStatus,
      });
      setForm(INITIAL);
      toast.success(
        result.notificationStatus === "sent"
          ? "Consultation request submitted successfully."
          : "Consultation request saved. The UNIDEX team will review it shortly.",
      );
    },
    onError: (error) => {
      toast.error(error.message || "We could not submit your request right now. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    mutation.mutate({ ...form, notes: form.notes.trim(), sourcePage: "/#contact" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(3,7,10,0.72),rgba(3,7,10,0.56))] p-5 sm:p-6"
      noValidate
    >
      <div className="grid gap-4 md:grid-cols-2">
        <SelectField
          label="Engagement type"
          id="engagement-type"
          value={form.engagementType}
          onChange={set("engagementType")}
          options={ENGAGEMENT_OPTIONS}
        />
        <InputField
          label="Industry"
          id="industry"
          placeholder="SaaS, hospitality, fintech..."
          value={form.industry}
          onChange={set("industry")}
        />
        <InputField
          label="Business name"
          id="company-name"
          placeholder="Your company"
          value={form.companyName}
          onChange={set("companyName")}
        />
        <InputField
          label="Team size"
          id="team-size"
          placeholder="10 people, 3 departments..."
          value={form.teamSize}
          onChange={set("teamSize")}
        />
        <TextAreaField
          label="Current tools"
          id="current-tools"
          placeholder="HubSpot, Bitrix24, Slack, Sheets, ERP..."
          value={form.currentTools}
          onChange={set("currentTools")}
          rows={3}
        />
        <TextAreaField
          label="Primary bottleneck"
          id="primary-pain"
          placeholder="Lead routing, reporting, billing, approvals..."
          value={form.primaryPain}
          onChange={set("primaryPain")}
          rows={3}
        />
        <TextAreaField
          label="Target outcome"
          id="target-outcome"
          placeholder="What should become faster, more reliable, or easier to scale?"
          value={form.targetOutcome}
          onChange={set("targetOutcome")}
          rows={3}
        />
        <TextAreaField
          label="Notes"
          id="notes"
          placeholder="Anything else the UNIDEX team should know before replying."
          value={form.notes}
          onChange={set("notes")}
          required={false}
          rows={3}
        />
        <InputField
          label="Timeline"
          id="timeline"
          placeholder="This month, next quarter..."
          value={form.timeline}
          onChange={set("timeline")}
        />
        <InputField
          label="Budget range"
          id="budget"
          placeholder="Starter, growth, enterprise..."
          value={form.budget}
          onChange={set("budget")}
        />
        <InputField
          label="Contact name"
          id="contact-name"
          placeholder="Your name"
          value={form.contactName}
          onChange={set("contactName")}
        />
        <InputField
          label="Email"
          id="email"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={set("email")}
        />
      </div>

      {/* Success feedback */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex items-start gap-3 rounded-[1.5rem] border border-[#bff8e6]/20 bg-[linear-gradient(180deg,rgba(164,255,222,0.12),rgba(255,255,255,0.03))] p-4 text-sm text-[#ebfff8]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "#98f4d6" }} aria-hidden="true" />
          <div>
            <p className="font-medium">Consultation request received.</p>
            <p className="mt-1 text-white/72">
              {feedback.submissionId
                ? `Reference ID: #${feedback.submissionId}. UNIDEX will review the workflow details and respond with the most practical next step.`
                : "UNIDEX will review the workflow details and respond with the most practical next step shortly."}
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#def6ec] px-6 py-3 text-sm font-semibold text-[#081019] transition hover:bg-white hover:-translate-y-px active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/40"
        aria-busy={mutation.isPending}
      >
        {mutation.isPending ? "Submitting request…" : "Submit consultation request"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

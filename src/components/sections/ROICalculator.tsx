import { useROI } from "@/hooks/useROI";

type SliderFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (v: number) => string;
};

function SliderField({ label, value, min, max, step = 1, onChange, formatValue }: SliderFieldProps) {
  const displayed = formatValue ? formatValue(value) : String(value);
  const id = `slider-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="rounded-[1.35rem] border border-white/10 bg-black/24 p-4 transition-colors duration-200 hover:border-[#c8ffef]/18 hover:bg-white/[0.035]">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm text-white/74">
          {label}
        </label>
        <span className="text-sm font-medium" style={{ color: "#dff8ee" }} aria-live="polite">
          {displayed}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 w-full"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={displayed}
      />
    </div>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  vivid?: boolean;
};

function MetricCard({ label, value, vivid }: MetricCardProps) {
  return (
    <div
      className={`rounded-[1.3rem] border p-4 transition-transform duration-200 hover:-translate-y-px ${
        vivid
          ? "border-[#bff8e6]/18 bg-[linear-gradient(180deg,rgba(178,255,229,0.12),rgba(255,255,255,0.03))]"
          : "border-white/10 bg-white/[0.045]"
      }`}
    >
      <div className="text-[0.72rem] uppercase tracking-[0.24em] text-white/50">{label}</div>
      <div className="mt-3 text-[1.15rem] tracking-[-0.03em] text-[#f5efe4] sm:text-[1.3rem]">
        {value}
      </div>
    </div>
  );
}

export default function ROICalculator() {
  const { inputs, result, setField } = useROI();

  return (
    <section
      id="roi-calculator"
      className="container py-14 sm:py-20"
      aria-labelledby="roi-heading"
    >
      <div className="grid gap-8 lg:grid-cols-[0.76fr_1.24fr]">
        <div>
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            ROI calculator
          </div>
          <h2
            id="roi-heading"
            className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking)",
              fontWeight: 500,
            }}
          >
            Automation is easiest to justify when the time, cost, and break-even logic are visible.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-white/68">
            Use this estimator to frame the economic conversation before a detailed audit defines
            the exact workflow scope.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 sm:p-8">
          {/* Sliders */}
          <fieldset>
            <legend className="sr-only">ROI calculator inputs</legend>
            <div className="grid gap-4 md:grid-cols-2">
              <SliderField
                label="Employees touching the process"
                value={inputs.employees}
                min={3}
                max={120}
                onChange={(v) => setField("employees", v)}
              />
              <SliderField
                label="Hours lost per week"
                value={inputs.hoursPerWeek}
                min={3}
                max={60}
                onChange={(v) => setField("hoursPerWeek", v)}
              />
              <SliderField
                label="Average hourly cost (€)"
                value={inputs.hourlyCost}
                min={10}
                max={120}
                onChange={(v) => setField("hourlyCost", v)}
                formatValue={(v) => `€${v}`}
              />
              <SliderField
                label="Processes to automate"
                value={inputs.processes}
                min={1}
                max={8}
                onChange={(v) => setField("processes", v)}
              />
            </div>
          </fieldset>

          {/* Results panel */}
          <div
            className="mt-6 rounded-[1.7rem] border border-[#bff8e6]/16 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.26)]"
            style={{
              background: "linear-gradient(135deg, rgba(8,16,18,0.95), rgba(16,41,37,0.92) 38%, rgba(31,48,68,0.88) 100%)",
            }}
            role="region"
            aria-label="ROI calculation results"
            aria-live="polite"
          >
            <div className="flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div
                  className="text-[0.7rem] uppercase tracking-[0.28em]"
                  style={{ color: "#9cecd8" }}
                >
                  Projected return
                </div>
                <div className="mt-3 flex items-end gap-3">
                  <span
                    className="text-[3rem] leading-none tracking-[-0.06em] text-[#edfff8] sm:text-[4rem]"
                    style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif" }}
                  >
                    {result.roiPercent}%
                  </span>
                  <span className="pb-2 text-sm text-[#d7efe7]">estimated annual ROI</span>
                </div>
              </div>
              <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.05] px-4 py-3">
                <p className="text-sm text-white/72">
                  Break-even in{" "}
                  <strong className="font-semibold text-[#effff8]">{result.breakEven.value}</strong>
                </p>
                <p className="mt-1 text-[0.78rem]" style={{ color: "#9fe7d3" }}>
                  {result.breakEven.helper}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
              <MetricCard label="Monthly hours saved" value={`${result.monthlyHoursSaved}h`} vivid />
              <MetricCard
                label="Yearly savings"
                value={`€${result.yearlySavings.toLocaleString()}`}
              />
              <MetricCard
                label="Est. investment"
                value={`€${result.estimatedInvestment.toLocaleString()}`}
              />
              <MetricCard label="Break-even" value={result.breakEven.value} />
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-white/62">
            Final scope depends on workflow complexity, integrations, exception handling, and
            adoption design, but this estimate gives a practical starting point for commercial
            decision-making.
          </p>
        </div>
      </div>
    </section>
  );
}

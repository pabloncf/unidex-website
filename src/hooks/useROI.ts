import { useState, useMemo } from "react";

export type ROIInputs = {
  employees: number;
  hoursPerWeek: number;
  hourlyCost: number;
  processes: number;
};

export type BreakEven = {
  value: string;
  helper: string;
};

export type ROIResult = {
  monthlyHoursSaved: number;
  yearlySavings: number;
  estimatedInvestment: number;
  roiPercent: number;
  breakEven: BreakEven;
};

function formatBreakEven(months: number): BreakEven {
  const days = months * 30;
  const hours = days * 24;
  const weeks = days / 7;

  if (hours < 72) {
    return { value: `${Math.max(1, Math.round(hours))} hours`, helper: "Rapid payback" };
  }
  if (days < 21) {
    return { value: `${Math.max(1, Math.round(days))} days`, helper: "Short payback window" };
  }
  if (weeks < 8) {
    return { value: `${Math.max(1, Number(weeks.toFixed(1)))} weeks`, helper: "Measured in weeks" };
  }
  return { value: `${Math.max(1, Number(months.toFixed(1)))} months`, helper: "Measured in months" };
}

const DEFAULT_INPUTS: ROIInputs = {
  employees: 12,
  hoursPerWeek: 18,
  hourlyCost: 32,
  processes: 3,
};

export function useROI() {
  const [inputs, setInputs] = useState<ROIInputs>(DEFAULT_INPUTS);

  const result = useMemo<ROIResult>(() => {
    const { employees, hoursPerWeek, hourlyCost, processes } = inputs;

    const automationMultiplier = Math.min(0.86, 0.34 + processes * 0.09);
    const monthlyHoursSaved = Math.round(hoursPerWeek * 4.33 * automationMultiplier);
    const yearlySavings = monthlyHoursSaved * hourlyCost * 12;
    const estimatedInvestment = Math.max(1400, processes * 980 + employees * 42);
    const roiPercent = Math.round(
      ((yearlySavings - estimatedInvestment) / estimatedInvestment) * 100,
    );
    const breakEvenMonths = Math.max(
      0.05,
      Number((estimatedInvestment / Math.max(1, monthlyHoursSaved * hourlyCost)).toFixed(2)),
    );

    return {
      monthlyHoursSaved,
      yearlySavings,
      estimatedInvestment,
      roiPercent,
      breakEven: formatBreakEven(breakEvenMonths),
    };
  }, [inputs]);

  const setField = <K extends keyof ROIInputs>(field: K, value: ROIInputs[K]) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  return { inputs, result, setField };
}

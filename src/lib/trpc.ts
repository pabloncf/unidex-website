/**
 * Mock tRPC client for local development.
 *
 * The real backend (tRPC + Express + MySQL) runs on the Manus platform.
 * This mock lets the UI run fully without a backend — the consultation
 * form simulates a successful submission after 1.2s.
 *
 * To connect to the real backend:
 *   1. Set VITE_API_URL to your server URL
 *   2. Replace this file with a real @trpc/client + @trpc/react-query setup
 */

import { useMutation } from "@tanstack/react-query";

type ConsultationInput = {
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
  notes?: string;
  sourcePage?: string;
};

type ConsultationResult = {
  success: true;
  submissionId: number | null;
  notificationStatus: "sent" | "failed";
};

async function mockSubmit(_input: ConsultationInput): Promise<ConsultationResult> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return {
    success: true,
    submissionId: Math.floor(Math.random() * 90000) + 10000,
    notificationStatus: "sent",
  };
}

export const trpc = {
  consultation: {
    submit: {
      useMutation: (options: {
        onSuccess?: (result: ConsultationResult) => void;
        onError?: (error: Error) => void;
      } = {}) => {
        const mutation = useMutation<ConsultationResult, Error, ConsultationInput>({
          mutationFn: mockSubmit,
          onSuccess: options.onSuccess,
          onError: options.onError,
        });

        return {
          mutate: mutation.mutate,
          isPending: mutation.isPending,
        };
      },
    },
  },
};

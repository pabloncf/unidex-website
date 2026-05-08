import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    theme="dark"
    className="toaster group"
    toastOptions={{
      style: {
        background: "#0f1318",
        border: "1px solid rgba(255,255,255,0.08)",
        color: "#fff",
      },
    }}
    {...props}
  />
);

export { Toaster };

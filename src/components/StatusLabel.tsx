import { cn } from "@/lib/utils";

interface StatusLabelProps {
  status: "success" | "warning" | "error" | "info";
  children: React.ReactNode;
}

export function StatusLabel({ status, children }: StatusLabelProps) {
  const statusClasses = {
    success: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    error: "bg-error text-error-foreground",
    info: "bg-info text-info-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded text-xs font-secondary font-medium",
        statusClasses[status]
      )}
    >
      {children}
    </span>
  );
}

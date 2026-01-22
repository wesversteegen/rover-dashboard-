import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  valueColor?: "default" | "success" | "primary" | "warning";
}

export function StatCard({ label, value, valueColor = "default" }: StatCardProps) {
  const valueColorClass = {
    default: "text-foreground",
    success: "text-success-foreground",
    primary: "text-primary",
    warning: "text-warning-foreground",
  };

  return (
    <div className="flex-1 bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-secondary text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "text-4xl font-primary font-bold",
            valueColorClass[valueColor]
          )}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

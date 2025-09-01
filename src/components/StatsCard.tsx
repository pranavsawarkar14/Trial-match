import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  className?: string;
  icon?: ReactNode;
  trend?: string;
}

const StatsCard = ({ title, value, className, icon, trend }: StatsCardProps) => {
  return (
    <div className={cn(
      "bg-card rounded-xl p-6 shadow-card border border-border",
      className
    )}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-muted-foreground">
          {title}
        </h3>
        {icon}
      </div>
      <p className="text-3xl font-bold text-foreground mb-1">
        {value}
      </p>
      {trend && (
        <p className="text-xs text-muted-foreground">
          {trend}
        </p>
      )}
    </div>
  );
};

export default StatsCard;

import type { MetricTabCardProps, StyleProps } from "@/components/types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

type Props = MetricTabCardProps & StyleProps;

export function MetricCard({
  title,
  value,
  delta,
  icon,
  isActive = false,
  onClick,
  className,
  contentClassName,
  iconWrapperClassName,
  activeStyles = `
    bg-[linear-gradient(96.75deg,#002B55_34.6%,#004485_96%)]
    text-white shadow-lg
  `,
  inactiveStyles = "bg-white hover:shadow text-gray-900",
}: Props) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "relative overflow-hidden pt-[18px] max-w-[588px] max-h-[188px] rounded-[14px] cursor-pointer transition-all shadow-[6px] shadow-[#0000000D]",
        isActive ? activeStyles : inactiveStyles,
        className
      )}
      style={{
        top: "1.17px",
        left: "-2.67px",
      }}
    >
      <CardContent
        className={cn(
          "flex items-center gap-4",
          contentClassName
        )}
      >
        {/* LEFT CONTENT */}
        <div className="flex-1">
          <p
            className={cn(
              "opacity-70 text-xs",
              isActive ? "text-[#DAE2FF]" : "text-[#7C7C7C]"
            )}
          >
            {title}
          </p>

          <div className="flex items-end gap-2">
            <h2
              className={cn(
                "mt-2 text-2xl font-bold",
                isActive ? "text-white" : "text-gray-900"
              )}
            >
              {value}
            </h2>

            {delta && (
              <div className={cn("text-sm font-medium flex", "self-end", delta.includes("+") ? "text-[#2EB73C]" : "text-[#F20000]")}>
                <>
                  {delta.includes("+") ? <TrendingUp /> : <TrendingDown />}
                </>
                <p className={cn("ms-2")}>
                  {delta}%
                </p>

              </div>

            )}
          </div>
        </div>

        {/* ICON */}
        <div
          className={cn(
            "w-15 h-15 rounded-[13px] flex items-center justify-center",
            isActive ? "bg-[#1E5084]" : "bg-blue-100",
            iconWrapperClassName
          )}
        >
          {icon}
        </div>
      </CardContent>

      {isActive && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "4px",
            background:
              "linear-gradient(90deg, #0160BB 0%, #01ACB5 100%)",
            borderBottomLeftRadius: "14px",
            borderBottomRightRadius: "14px",
          }}
        />
      )}
    </Card>
  );
}

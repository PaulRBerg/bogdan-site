import { DateTime } from "effect";

import { cn } from "@/lib/cn";

type TimestampProps = {
  className?: string;
  date?: DateTime.DateTime.Input;
  label?: string;
};

export function Timestamp({
  className,
  date = DateTime.unsafeNow(),
  label = "Last modified",
}: TimestampProps) {
  const dt = DateTime.unsafeMake(date);

  const year = DateTime.getPart(dt, "year");
  const month = String(DateTime.getPart(dt, "month")).padStart(2, "0");
  const day = String(DateTime.getPart(dt, "day")).padStart(2, "0");

  const formatted = `${year}-${month}-${day}`;

  return (
    <span className={cn("text-gray-500 text-xs dark:text-gray-400", className)}>
      {label}: {formatted}
    </span>
  );
}

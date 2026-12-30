import { createLucideIcon, type LucideProps } from "lucide-react";

const OpenLine = createLucideIcon("messagepilot", [
  [
    "path",
    {
      d: "M9.4 6.5H9A5.5 5.5 0 0 0 3.5 12v8.1L9 17.5h6a5.5 5.5 0 0 0 0-11l1.7-3",
      key: "bubble",
    },
  ],
  ["path", { d: "M9.2 11.35v1.3", key: "left-eye" }],
  ["path", { d: "M15.2 11.35v1.3", key: "right-eye" }],
]);

export function MessagepilotIcon({ strokeWidth = 3, ...props }: LucideProps) {
  return <OpenLine strokeWidth={strokeWidth} {...props} />;
}

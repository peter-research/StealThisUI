import { cn } from "@/lib/cn";
import { Loader2 } from "lucide-react";

// Simple loading spinner using lucide-react. Adapted from shadcn/ui (MIT).
export function Spinner({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <Loader2
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

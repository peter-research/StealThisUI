import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";

export interface SpinnerProps extends React.ComponentPropsWithoutRef<"svg"> {}

const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, ...props }, ref) => {
    return (
      <Loader2
        ref={ref}
        role="status"
        aria-label="Loading"
        className={cn("size-4 animate-spin", className)}
        {...props}
      />
    );
  }
);
Spinner.displayName = "Spinner";

export { Spinner };

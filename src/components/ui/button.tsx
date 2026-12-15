import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg text-center text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.99]",
        outline:
          "border border-input bg-transparent text-foreground hover:bg-surface-elevated",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-surface-elevated hover:text-foreground",
        subtle:
          "border border-border bg-surface-elevated text-foreground hover:border-border-strong",
      },
      size: {
        default: "min-h-[44px] px-5 py-2.5",
        sm: "min-h-[44px] px-4 py-2 text-[13px]",
        lg: "min-h-[48px] px-6 py-3 text-[15px]",
        icon: "min-h-[44px] min-w-[44px] h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

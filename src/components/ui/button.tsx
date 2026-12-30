
import type { ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
    [
        "inline-flex items-center justify-center gap-2",
        "whitespace-nowrap rounded-button",
        "font-semibold",
        "transition-colors duration-200",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-brand",
        "focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
    ],
    {
        variants: {
            variant: {
                primary:
                    "bg-brand text-white hover:bg-brand-hover active:bg-brand-active",

                secondary:
                    "border border-brand/30 bg-transparent text-brand hover:bg-brand hover:text-white",
            },

            size: {
                sm: "min-h-10 px-4 text-xs",
                md: "min-h-12 px-7 text-sm",
                lg: "min-h-14 px-8 text-base",
            },
        },

        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
    VariantProps<typeof buttonVariants>;

export function Button({
    children,
    variant,
    size,
    className,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        >
            {children}
        </button>
    );
}

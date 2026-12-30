
import type { ComponentProps } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { buttonVariants } from "./button";

type ButtonLinkProps = ComponentProps<typeof Link> & {
    variant?: "primary" | "secondary";
    size?: "sm" | "md" | "lg";
    className?: string;
};

export function ButtonLink({
    variant = "primary",
    size = "md",
    className,
    children,
    ...props
}: ButtonLinkProps) {
    return (
        <Link
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        >
            {children}
        </Link>
    );
}

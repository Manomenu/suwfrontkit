import { useState, type ComponentProps } from "react";

import { Tooltip } from "../tooltip/Tooltip.js";
import { Button } from "./Button.js";

function CopyIcon() {
    return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <rect x="5.25" y="5.25" width="8" height="8" rx="1.5" />
            <path d="M10.75 5.25v-1.5a1.5 1.5 0 0 0-1.5-1.5h-5a1.5 1.5 0 0 0-1.5 1.5v5a1.5 1.5 0 0 0 1.5 1.5h1.5" />
        </svg>
    );
}

function CopiedIcon() {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M3.5 8.5l3 3 6-7" />
        </svg>
    );
}

export function CopyButton({
    value,
    label,
    copiedLabel = "Copied",
    icon = false,
    variant = icon ? "ghost" : "outline",
    size = icon ? "icon" : "sm",
    ...props
}: Omit<ComponentProps<typeof Button>, "onClick" | "children" | "asChild"> & {
    value: string;
    label: string;
    copiedLabel?: string;
    icon?: boolean;
}) {
    const [copied, setCopied] = useState<string | null>(null);
    const said = copied === value ? copiedLabel : label;
    const button = (
        <Button
            type="button"
            variant={variant}
            size={size}
            onClick={() => {
                navigator.clipboard.writeText(value).then(
                    () => {
                        setCopied(value);
                    },
                    () => undefined,
                );
            }}
            {...(icon && { "aria-label": said })}
            {...props}
        >
            {icon ? copied === value ? <CopiedIcon /> : <CopyIcon /> : said}
        </Button>
    );
    return icon ? <Tooltip label={said}>{button}</Tooltip> : button;
}

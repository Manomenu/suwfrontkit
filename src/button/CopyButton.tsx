import type { ComponentProps } from "react";

import { Button } from "./Button.js";
import { useCopy } from "./useCopy.js";

export function CopyButton({
    value,
    label,
    copiedLabel = "Copied",
    variant = "outline",
    size = "sm",
    ...props
}: Omit<ComponentProps<typeof Button>, "onClick" | "children" | "asChild"> & { value: string; label: string; copiedLabel?: string }) {
    const { copied, copy } = useCopy(value);
    return (
        <Button type="button" variant={variant} size={size} onClick={copy} {...props}>
            {copied ? copiedLabel : label}
        </Button>
    );
}

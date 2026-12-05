import { useState } from "react";

export function useCopy(value: string) {
    const [copied, setCopied] = useState<string | null>(null);
    return {
        copied: copied === value,
        copy: () => {
            navigator.clipboard.writeText(value).then(
                () => {
                    setCopied(value);
                },
                () => undefined,
            );
        },
    };
}

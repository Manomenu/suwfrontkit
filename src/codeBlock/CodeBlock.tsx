import { Button } from "../button/Button.js";
import { useCopy } from "../button/useCopy.js";
import { Tooltip } from "../tooltip/Tooltip.js";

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

export function CodeBlock({ code, copyLabel, copiedLabel = "Copied" }: { code: string; copyLabel: string; copiedLabel?: string }) {
    const { copied, copy } = useCopy(code);
    const label = copied ? copiedLabel : copyLabel;
    return (
        <div className="relative">
            <pre className="overflow-x-auto rounded-md border border-border bg-secondary p-3 pr-12 font-mono text-sm">
                <code>{code}</code>
            </pre>
            <Tooltip label={label}>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={label}
                    onClick={copy}
                    className="absolute top-1.5 right-1.5 size-8"
                >
                    {copied ? <CopiedIcon /> : <CopyIcon />}
                </Button>
            </Tooltip>
        </div>
    );
}

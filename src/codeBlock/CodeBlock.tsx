import { CopyButton } from "../button/CopyButton.js";

export function CodeBlock({ code, copyLabel, copiedLabel }: { code: string; copyLabel: string; copiedLabel?: string }) {
    return (
        <div className="relative">
            <pre className="overflow-x-auto rounded-md border border-border bg-secondary p-3 pr-12 font-mono text-sm">
                <code>{code}</code>
            </pre>
            <CopyButton
                icon
                value={code}
                label={copyLabel}
                {...(copiedLabel !== undefined && { copiedLabel })}
                className="absolute top-1.5 right-1.5 size-8"
            />
        </div>
    );
}

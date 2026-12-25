import { Tabs as RadixTabs } from "radix-ui";
import type { ReactNode } from "react";

import { Tooltip } from "../tooltip/Tooltip.js";

export function Tabs<Value extends string>({
    label,
    tabs,
    value,
    onValueChange,
    children,
}: {
    label: string;
    tabs: readonly { value: Value; label: string; aside?: ReactNode; disabledBecause?: string | undefined }[];
    value: Value;
    onValueChange: (value: Value) => void;
    children: ReactNode;
}) {
    return (
        <RadixTabs.Root
            value={value}
            onValueChange={(next) => {
                const chosen = tabs.find((tab) => tab.value === next);
                if (chosen !== undefined && chosen.disabledBecause === undefined) onValueChange(chosen.value);
            }}
            className="flex flex-col gap-4"
        >
            <RadixTabs.List aria-label={label} className="flex gap-6 border-b border-border">
                {tabs.map(({ disabledBecause, ...tab }) => (
                    <Tooltip key={tab.value} label={disabledBecause} side="bottom" disabled={disabledBecause === undefined}>
                        <RadixTabs.Trigger
                            value={tab.value}
                            aria-disabled={disabledBecause !== undefined}
                            className="-mb-px flex cursor-pointer items-center gap-2 border-b-2 border-transparent px-1 pb-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-disabled:cursor-not-allowed aria-disabled:text-placeholder aria-disabled:hover:text-placeholder aria-selected:border-primary aria-selected:text-foreground aria-selected:hover:text-foreground"
                        >
                            {tab.label}
                            {tab.aside}
                        </RadixTabs.Trigger>
                    </Tooltip>
                ))}
            </RadixTabs.List>
            <RadixTabs.Content value={value} className="flex flex-col gap-4 outline-none">
                {children}
            </RadixTabs.Content>
        </RadixTabs.Root>
    );
}

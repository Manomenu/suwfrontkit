import { Tabs as RadixTabs } from "radix-ui";
import type { ReactNode } from "react";

export function Tabs<Value extends string>({
    label,
    tabs,
    value,
    onValueChange,
    children,
}: {
    label: string;
    tabs: readonly { value: Value; label: string; count?: number }[];
    value: Value;
    onValueChange: (value: Value) => void;
    children: ReactNode;
}) {
    return (
        <RadixTabs.Root
            value={value}
            onValueChange={(next) => {
                const chosen = tabs.find((tab) => tab.value === next);
                if (chosen !== undefined) onValueChange(chosen.value);
            }}
            className="flex flex-col gap-4"
        >
            <RadixTabs.List aria-label={label} className="flex gap-6 border-b border-border">
                {tabs.map((tab) => (
                    <RadixTabs.Trigger
                        key={tab.value}
                        value={tab.value}
                        className="-mb-px flex cursor-pointer items-center gap-2 border-b-2 border-transparent px-1 pb-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=active]:border-primary data-[state=active]:text-foreground"
                    >
                        {tab.label}
                        {tab.count !== undefined && tab.count > 0 && (
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-bold text-muted-foreground tabular-nums">
                                {tab.count}
                            </span>
                        )}
                    </RadixTabs.Trigger>
                ))}
            </RadixTabs.List>
            <RadixTabs.Content value={value} className="flex flex-col gap-4 outline-none">
                {children}
            </RadixTabs.Content>
        </RadixTabs.Root>
    );
}

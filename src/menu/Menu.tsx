import { createContext, useContext, useRef, type ReactElement, type ReactNode } from "react";
import { DropdownMenu as Primitive } from "radix-ui";

type Action = () => void;

const SelectContext = createContext<(action: Action) => void>((action) => {
    action();
});

export function Menu({
    trigger,
    align = "start",
    children,
}: {
    trigger: ReactElement;
    align?: "start" | "end";
    children: ReactNode;
}) {
    const opener = useRef<HTMLButtonElement>(null);
    const pending = useRef<Action | null>(null);
    return (
        <Primitive.Root modal={false}>
            <Primitive.Trigger asChild ref={opener}>
                {trigger}
            </Primitive.Trigger>
            <Primitive.Portal>
                <Primitive.Content
                    align={align}
                    sideOffset={6}
                    collisionPadding={8}
                    onCloseAutoFocus={(event) => {
                        const action = pending.current;
                        if (action === null) return;
                        pending.current = null;
                        event.preventDefault();
                        opener.current?.focus();
                        action();
                    }}
                    className="z-50 min-w-56 rounded-md border border-border bg-secondary p-1 text-foreground shadow-md outline-none"
                >
                    <SelectContext.Provider
                        value={(action) => {
                            pending.current = action;
                        }}
                    >
                        {children}
                    </SelectContext.Provider>
                </Primitive.Content>
            </Primitive.Portal>
        </Primitive.Root>
    );
}

export function MenuItem({ onSelect, disabled = false, children }: { onSelect: Action; disabled?: boolean; children: ReactNode }) {
    const select = useContext(SelectContext);
    return (
        <Primitive.Item
            disabled={disabled}
            onSelect={() => {
                select(onSelect);
            }}
            className="flex h-8 cursor-default items-center gap-2 rounded-sm px-2 text-sm outline-none select-none data-[disabled]:text-placeholder data-[highlighted]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0"
        >
            {children}
        </Primitive.Item>
    );
}

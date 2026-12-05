import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { CodeBlock } from "./CodeBlock.js";

afterEach(() => {
    vi.unstubAllGlobals();
});

it("shows its code and copies all of it from the button in its corner, which then says it copied", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const code = '{\n  "mcpServers": {}\n}';
    render(<CodeBlock code={code} copyLabel="Copy the entry" copiedLabel="Copied" />);

    expect(screen.getByRole("code").textContent).toBe(code);
    await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Copy the entry" }));
        await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith(code);
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
});

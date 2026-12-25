import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Tabs } from "./Tabs.js";

const TABS = [
    { value: "overview", label: "Overview" },
    { value: "threads", label: "Threads", aside: <span>2</span> },
    { value: "knowledge", label: "Knowledge" },
] as const;

it("is a tab list named by its label, the chosen tab selected and its content in the panel it controls", () => {
    render(
        <Tabs label="Company" tabs={TABS} value="threads" onValueChange={vi.fn()}>
            <p>Open threads</p>
        </Tabs>,
    );

    expect(screen.getByRole("tablist", { name: "Company" })).toBeTruthy();
    const chosen = screen.getByRole("tab", { name: /^Threads\s*2$/u });
    expect(chosen.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("false");
    expect(screen.getByRole("tabpanel").textContent).toBe("Open threads");
    expect(screen.getByRole("tabpanel").id).toBe(chosen.getAttribute("aria-controls"));
});

it("gives back the tab pressed", () => {
    const onValueChange = vi.fn();
    render(
        <Tabs label="Company" tabs={TABS} value="overview" onValueChange={onValueChange}>
            <p>Thesis</p>
        </Tabs>,
    );

    fireEvent.mouseDown(screen.getByRole("tab", { name: "Knowledge" }), { button: 0 });

    expect(new Set(onValueChange.mock.calls.flat())).toEqual(new Set(["knowledge"]));
});

it("keeps a disabled tab in its place in the row and never gives it back when pressed; the arrow keys reach it and it says why", async () => {
    const onValueChange = vi.fn();
    render(
        <Tabs
            label="Company"
            tabs={[
                { value: "overview", label: "Overview" },
                { value: "threads", label: "Threads", disabledBecause: "No threads yet." },
                { value: "knowledge", label: "Knowledge" },
            ]}
            value="overview"
            onValueChange={onValueChange}
        >
            <p>Thesis</p>
        </Tabs>,
    );

    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["Overview", "Threads", "Knowledge"]);
    const disabled = screen.getByRole("tab", { name: "Threads" });
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByRole("tab", { name: "Knowledge" }).getAttribute("aria-disabled")).toBe("false");

    fireEvent.mouseDown(disabled, { button: 0 });
    fireEvent.click(disabled);

    expect(onValueChange).not.toHaveBeenCalled();

    const first = screen.getByRole("tab", { name: "Overview" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });

    await waitFor(() => {
        expect(document.activeElement).toBe(disabled);
    });
    expect((await screen.findByRole("tooltip")).textContent).toBe("No threads yet.");
    expect(onValueChange).not.toHaveBeenCalled();
});

it("says why a disabled tab is disabled when the pointer rests on it, and nothing on the others", async () => {
    render(
        <Tabs
            label="Company"
            tabs={[
                { value: "overview", label: "Overview" },
                { value: "threads", label: "Threads", disabledBecause: "No threads yet." },
            ]}
            value="overview"
            onValueChange={vi.fn()}
        >
            <p>Thesis</p>
        </Tabs>,
    );

    fireEvent.pointerMove(screen.getByRole("tab", { name: "Overview" }));
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.pointerMove(screen.getByRole("tab", { name: "Threads" }));
    expect((await screen.findByRole("tooltip")).textContent).toBe("No threads yet.");
});

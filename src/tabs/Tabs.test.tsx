import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Tabs } from "./Tabs.js";

const TABS = [
    { value: "overview", label: "Overview" },
    { value: "threads", label: "Threads", count: 2 },
    { value: "knowledge", label: "Knowledge", count: 0 },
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

it("shows a count only when it is above zero", () => {
    render(
        <Tabs label="Company" tabs={TABS} value="overview" onValueChange={vi.fn()}>
            <p>Thesis</p>
        </Tabs>,
    );

    expect(screen.getByRole("tab", { name: "Knowledge" })).toBeTruthy();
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

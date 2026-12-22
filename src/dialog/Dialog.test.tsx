import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Dialog } from "./Dialog.js";

it("is a modal dialog named by its title, described by its description, hiding the page from assistive technology", () => {
    const { container } = render(<Dialog open onOpenChange={vi.fn()} title="Rename" description="The new name shows everywhere." />);

    const dialog = screen.getByRole("dialog", { name: "Rename" });
    expect(container.getAttribute("aria-hidden")).toBe("true");
    expect(document.getElementById(dialog.getAttribute("aria-describedby") ?? "")?.textContent).toBe("The new name shows everywhere.");
});

it("without a description points at none", () => {
    render(<Dialog open onOpenChange={vi.fn()} title="Rename" />);

    expect(screen.getByRole("dialog").hasAttribute("aria-describedby")).toBe(false);
});

it("asks to close on Escape and renders nothing while closed", () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
        <Dialog open onOpenChange={onOpenChange} title="Rename" actions={<button type="button">Save</button>}>
            <p>Body</p>
        </Dialog>,
    );
    expect(screen.getByText("Body")).toBeTruthy();

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);

    rerender(<Dialog open={false} onOpenChange={onOpenChange} title="Rename" />);
    expect(screen.queryByRole("dialog")).toBeNull();
});

function Opener() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setOpen(true);
                }}
            >
                Rename
            </button>
            <Dialog
                open={open}
                onOpenChange={setOpen}
                title="Rename ASML"
                actions={
                    <>
                        <button type="button">Cancel</button>
                        <button type="button">Save</button>
                    </>
                }
            />
        </>
    );
}

it("keeps Tab inside, closes on Escape and gives focus back to what opened it", async () => {
    render(<Opener />);
    const opener = screen.getByRole("button", { name: "Rename" });
    opener.focus();
    fireEvent.click(opener);

    const dialog = screen.getByRole("dialog", { name: "Rename ASML" });
    const save = screen.getByRole("button", { name: "Save" });
    save.focus();
    fireEvent.keyDown(save, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancel" }));

    fireEvent.keyDown(dialog, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => {
        expect(document.activeElement).toBe(opener);
    });
});

it("is narrow by default and wider when asked", () => {
    const { rerender } = render(<Dialog open onOpenChange={vi.fn()} title="Rename" />);
    expect(screen.getByRole("dialog").className).toContain("max-w-lg");

    rerender(<Dialog open onOpenChange={vi.fn()} title="Rename" width="wide" />);
    expect(screen.getByRole("dialog").className).toContain("max-w-3xl");
    expect(screen.getByRole("dialog").className).not.toContain("max-w-lg");
});

it("with closable has a Close button that asks to close, and its body scrolls on its own between the title and the actions", () => {
    const onOpenChange = vi.fn();
    render(
        <Dialog open onOpenChange={onOpenChange} title="Source" closable actions={<button type="button">Copy</button>}>
            <p>A long article</p>
        </Dialog>,
    );

    const body = screen.getByText("A long article").parentElement?.parentElement;
    expect(body?.dataset["slot"]).toBe("dialog-body");
    expect(body?.className).toContain("overflow-y-auto");
    expect(screen.getByRole("dialog").className).not.toContain("overflow-y-auto");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
});

it("without closable has no Close button", () => {
    render(<Dialog open onOpenChange={vi.fn()} title="Rename" />);

    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
});

it("puts what leads the title just before it, outside the name of the dialog", () => {
    render(<Dialog open onOpenChange={vi.fn()} title="Rename" titleLead={<svg role="img" aria-label="Pencil" />} />);

    const title = screen.getByRole("heading", { name: "Rename" });
    expect(title.previousElementSibling?.contains(screen.getByRole("img", { name: "Pencil" }))).toBe(true);
    expect(screen.getByRole("dialog", { name: "Rename" })).toBeTruthy();
});

it("without a lead starts with the title", () => {
    render(<Dialog open onOpenChange={vi.fn()} title="Rename" />);

    expect(screen.getByRole("heading", { name: "Rename" }).previousElementSibling).toBeNull();
});

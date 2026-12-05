import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Dialog } from "../dialog/Dialog.js";
import { Menu, MenuItem } from "./Menu.js";

function open() {
    fireEvent.keyDown(screen.getByRole("button", { name: "Profile" }), { key: "Enter" });
}

it("opens from its button as a menu named by that button, its items as menu items", () => {
    render(
        <Menu trigger={<button type="button">Profile</button>}>
            <MenuItem onSelect={vi.fn()}>Connect Claude Desktop</MenuItem>
            <MenuItem onSelect={vi.fn()} disabled>
                Sign out
            </MenuItem>
        </Menu>,
    );
    expect(screen.queryByRole("menu")).toBeNull();

    open();

    const menu = screen.getByRole("menu", { name: "Profile" });
    expect(screen.getByRole("button", { name: "Profile" }).getAttribute("aria-expanded")).toBe("true");
    expect(menu.contains(screen.getByRole("menuitem", { name: "Connect Claude Desktop" }))).toBe(true);
    expect(screen.getByRole("menuitem", { name: "Sign out" }).getAttribute("aria-disabled")).toBe("true");
});

it("closes on Escape and gives the focus back to its button", async () => {
    render(
        <Menu trigger={<button type="button">Profile</button>}>
            <MenuItem onSelect={vi.fn()}>Connect Claude Desktop</MenuItem>
        </Menu>,
    );
    open();

    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

    expect(screen.queryByRole("menu")).toBeNull();
    await waitFor(() => {
        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Profile" }));
    });
});

function ConnectFromMenu() {
    const [connecting, setConnecting] = useState(false);
    return (
        <>
            <Menu trigger={<button type="button">Profile</button>}>
                <MenuItem
                    onSelect={() => {
                        setConnecting(true);
                    }}
                >
                    Connect Claude Desktop
                </MenuItem>
            </Menu>
            <Dialog open={connecting} onOpenChange={setConnecting} title="Connect Claude Desktop" />
        </>
    );
}

it("runs a chosen item once the menu has closed, so a dialog it opens gives the focus back to the menu's button", async () => {
    render(<ConnectFromMenu />);
    open();

    fireEvent.click(screen.getByRole("menuitem", { name: "Connect Claude Desktop" }));
    const dialog = await screen.findByRole("dialog", { name: "Connect Claude Desktop" });
    expect(screen.queryByRole("menu")).toBeNull();

    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => {
        expect(screen.queryByRole("dialog")).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Profile" }));
    });
});

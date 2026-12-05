import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { Button } from "../button/Button.js";
import { Menu, MenuItem } from "./Menu.js";

function ProfileIcon() {
    return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <circle cx="8" cy="5.5" r="2.75" />
            <path d="M2.75 14c.5-2.75 2.6-4.25 5.25-4.25s4.75 1.5 5.25 4.25" />
        </svg>
    );
}

const meta = {
    component: Menu,
    args: {
        align: "end",
        trigger: (
            <Button type="button" variant="ghost" size="icon" aria-label="Profile">
                <ProfileIcon />
            </Button>
        ),
        children: (
            <>
                <MenuItem onSelect={fn()}>Connect Claude Desktop</MenuItem>
                <MenuItem onSelect={fn()} disabled>
                    Sign out
                </MenuItem>
            </>
        ),
    },
    render: (args) => (
        <div className="flex h-48 w-[480px] items-start justify-end border-b border-border p-2">
            <Menu {...args} />
        </div>
    ),
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const OpenedFromTheKeyboard: Story = {
    play: async ({ canvasElement }) => {
        const button = within(canvasElement).getByRole("button", { name: "Profile" });
        button.focus();
        await userEvent.keyboard("{Enter}");
        const menu = await within(document.body).findByRole("menu", { name: "Profile" });
        await expect(button).toHaveAttribute("data-state", "open");
        await expect(within(menu).getByRole("menuitem", { name: "Connect Claude Desktop" })).toHaveFocus();
        await expect(within(menu).getByRole("menuitem", { name: "Sign out" })).toHaveAttribute("aria-disabled", "true");
    },
};

export const ClosesOnEscapeOrAClickBeside: Story = {
    play: async ({ canvasElement }) => {
        const button = within(canvasElement).getByRole("button", { name: "Profile" });
        await userEvent.click(button);
        await within(document.body).findByRole("menu");
        await userEvent.keyboard("{Escape}");
        await expect(within(document.body).queryByRole("menu")).toBeNull();
        await expect(button).toHaveFocus();

        await userEvent.click(button);
        await within(document.body).findByRole("menu");
        await userEvent.click(canvasElement);
        await expect(within(document.body).queryByRole("menu")).toBeNull();
    },
};

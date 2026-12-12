import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";

import { Badge } from "../badge/Badge.js";
import { Tabs } from "./Tabs.js";

const TABS = [
    { value: "overview", label: "Overview" },
    { value: "threads", label: "Threads", aside: <Badge variant="neutral">2</Badge> },
    { value: "knowledge", label: "Knowledge" },
] as const;

type Tab = (typeof TABS)[number]["value"];

const CONTENT: Record<Tab, string> = {
    overview: "The thesis and its assumptions.",
    threads: "The open threads, as a list or on the price chart.",
    knowledge: "The facts the research found, each with its source.",
};

function Company() {
    const [tab, setTab] = useState<Tab>("overview");
    return (
        <div className="w-[640px]">
            <Tabs label="Company" tabs={TABS} value={tab} onValueChange={setTab}>
                <p className="text-sm">{CONTENT[tab]}</p>
            </Tabs>
        </div>
    );
}

const meta = { component: Company, title: "Tabs" } satisfies Meta<typeof Company>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ShowsThePressedTab: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("tab", { name: "Threads 2" }));
        await expect(canvas.getByRole("tab", { name: "Threads 2" })).toHaveAttribute("aria-selected", "true");
        await expect(canvas.getByRole("tabpanel")).toHaveTextContent(CONTENT.threads);
    },
};

export const MovesWithTheArrowKeys: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
        await userEvent.keyboard("{ArrowRight}");
        await expect(canvas.getByRole("tab", { name: "Threads 2" })).toHaveAttribute("aria-selected", "true");
    },
};

function NewCompany() {
    return (
        <div className="w-[640px]">
            <Tabs
                label="Company"
                tabs={[
                    { value: "overview", label: "Overview" },
                    { value: "threads", label: "Threads", disabled: true },
                    { value: "knowledge", label: "Knowledge", disabled: true },
                ]}
                value="overview"
                onValueChange={() => undefined}
            >
                <p className="text-sm">Nothing is researched yet: a tab with nothing to show keeps its place, greyed out.</p>
            </Tabs>
        </div>
    );
}

export const GreysOutATabWithNothingToShow: Story = {
    render: () => <NewCompany />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("tab", { name: "Threads" }));
        await expect(canvas.getByRole("tab", { name: "Threads" })).toBeDisabled();
        await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    },
};

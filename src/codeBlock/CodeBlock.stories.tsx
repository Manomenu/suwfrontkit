import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "./CodeBlock.js";

const ENTRY = JSON.stringify(
    { mcpServers: { suwstocks: { command: "npx", args: ["-y", "mcp-remote@0.17.4", "http://127.0.0.1:6371/mcp"] } } },
    null,
    2,
);

const meta = {
    component: CodeBlock,
    args: { code: ENTRY, copyLabel: "Copy the entry" },
    render: (args) => (
        <div className="w-[560px]">
            <CodeBlock {...args} />
        </div>
    ),
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Entry: Story = {};

export const OneLine: Story = { args: { code: "http://suwstocks.example.com/mcp", copyLabel: "Copy the address" } };

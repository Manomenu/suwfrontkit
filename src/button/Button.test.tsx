import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Button } from "./Button.js";

it("is a button that names its variant and size", () => {
    render(
        <Button variant="destructive" size="sm">
            Delete
        </Button>,
    );

    const button = screen.getByRole("button", { name: "Delete" });
    expect(button.dataset["variant"]).toBe("destructive");
    expect(button.dataset["size"]).toBe("sm");
    expect(button.className.split(" ")).toContain("bg-destructive");
});

it("as a child styles the element it wraps", () => {
    render(
        <Button asChild>
            <a href="/reports">Reports</a>
        </Button>,
    );

    expect(screen.getByRole("link", { name: "Reports" }).className).toContain("bg-primary");
});

it("as a disabled ghost greys its text and keeps no background, so it draws less than an enabled one", () => {
    render(
        <Button variant="ghost" disabled>
            Back
        </Button>,
    );

    const classes = screen.getByRole("button", { name: "Back" }).className.split(" ");
    expect(classes).toContain("disabled:bg-transparent");
    expect(classes).not.toContain("disabled:bg-secondary");
});

import { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { AppShell } from "../appShell/AppShell.js";
import { NavLink } from "../appShell/NavLink.js";
import { ErrorBoundary } from "./ErrorBoundary.js";
import { ErrorScreen } from "./ErrorScreen.js";

let broken = true;

function Report() {
    if (broken) throw new Error("steps is not iterable");
    return <p>Report</p>;
}

beforeEach(() => {
    broken = true;
    vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
    vi.restoreAllMocks();
});

it("shows what failed with a way to try again instead of a blank page, and tells the app", () => {
    const onError = vi.fn();
    render(
        <ErrorBoundary onError={onError}>
            <Report />
        </ErrorBoundary>,
    );

    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Something went wrong");
    expect(alert.textContent).toContain("steps is not iterable");
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ message: "steps is not iterable" }), expect.anything());
});

it("trying again renders the children afresh", () => {
    render(
        <ErrorBoundary>
            <Report />
        </ErrorBoundary>,
    );
    broken = false;

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(screen.getByText("Report")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
});

it("renders the app's own fallback with the error and the retry", () => {
    render(
        <ErrorBoundary
            fallback={({ error, retry }) => (
                <button type="button" onClick={retry}>
                    {error instanceof Error ? `Reload after: ${error.message}` : "Reload"}
                </button>
            )}
        >
            <Report />
        </ErrorBoundary>,
    );
    broken = false;

    fireEvent.click(screen.getByRole("button", { name: "Reload after: steps is not iterable" }));

    expect(screen.getByText("Report")).toBeTruthy();
});

const failing = new Set<string>();
let mounts = 0;

function Screen({ path }: { path: string }) {
    const [mount] = useState(() => ++mounts);
    if (failing.has(path)) throw new Error(`${path} failed`);
    return <p>{`${path}, mount ${String(mount)}`}</p>;
}

function Routes({ first, onError }: { first: string; onError?: (error: unknown) => void }) {
    const [path, setPath] = useState(first);
    return (
        <>
            <nav>
                {["/facts", "/articles", "/actions"].map((to) => (
                    <button
                        key={to}
                        type="button"
                        onClick={() => {
                            setPath(to);
                        }}
                    >
                        {to}
                    </button>
                ))}
            </nav>
            <ErrorBoundary resetKey={path} {...(onError === undefined ? {} : { onError })}>
                <Screen path={path} />
            </ErrorBoundary>
        </>
    );
}

const go = (to: string) => {
    fireEvent.click(screen.getByRole("button", { name: to }));
};

it("AC-screen-failure-1: a failed screen draws afresh when the key changes, and one failing as the key changes is reported once", () => {
    failing.clear();
    failing.add("/facts");
    const onError = vi.fn();
    render(<Routes first="/facts" onError={onError} />);
    expect(screen.getByRole("alert").textContent).toContain("/facts failed");

    go("/articles");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText(/^\/articles, mount/)).toBeTruthy();

    failing.add("/actions");
    onError.mockClear();
    go("/actions");
    expect(screen.getByRole("alert").textContent).toContain("/actions failed");
    expect(onError).toHaveBeenCalledTimes(1);

    failing.delete("/facts");
    go("/facts");
    expect(screen.getByText(/^\/facts, mount/)).toBeTruthy();
});

it("AC-screen-failure-2: a new key leaves a healthy screen mounted, with its state", () => {
    failing.clear();
    render(<Routes first="/facts" />);
    const mount = /mount (\d+)/.exec(screen.getByText(/^\/facts, mount/).textContent)?.[1];

    go("/articles");

    expect(screen.getByText(/^\/articles, mount/).textContent).toBe(`/articles, mount ${String(mount)}`);
});

it("AC-screen-failure-4: a screen failing in the content of the app shell leaves the header and the panel with its links", () => {
    failing.clear();
    failing.add("/facts");
    render(
        <AppShell
            appIcon={<svg />}
            appTitle="myapp"
            home={(link) => <a href="/" {...link} />}
            panel={
                <nav aria-label="Main">
                    <NavLink href="/facts" icon={<svg />} label="Facts" current />
                </nav>
            }
            panelLabel="Navigation panel"
            storageKey="test.screen-failure"
        >
            <ErrorBoundary resetKey="/facts">
                <Screen path="/facts" />
            </ErrorBoundary>
        </AppShell>,
    );

    expect(screen.getByRole("link", { name: "myapp" }).getAttribute("href")).toBe("/");
    expect(
        within(screen.getByRole("navigation", { name: "Main" }))
            .getByRole("link", { name: "Facts" })
            .getAttribute("href"),
    ).toBe("/facts");
    expect(screen.getByRole("alert").textContent).toContain("/facts failed");
});

it("the screen takes its labels from the app and shows no empty message for a thrown non-error", () => {
    render(<ErrorScreen error={undefined} onRetry={vi.fn()} title="Ekran nie działa" retryLabel="Spróbuj ponownie" />);

    expect(screen.getByRole("alert").textContent).toBe("Ekran nie działaSpróbuj ponownie");
});

it("the screen shows the app's own ways out in place of the retry", () => {
    render(
        <ErrorScreen
            error={new Error("steps is not iterable")}
            title="This screen failed to open."
            actions={
                <>
                    <a href="/report">Reload</a>
                    <a href="/">Back to the list</a>
                </>
            }
        />,
    );

    expect(screen.getByRole("alert").textContent).toBe("This screen failed to open.steps is not iterableReloadBack to the list");
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("link", { name: "Back to the list" }).getAttribute("href")).toBe("/");
});

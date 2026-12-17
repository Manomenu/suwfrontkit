# suwfrontkit

`@maniumek/suwfrontkit`: the look of our desktop web apps in one package. Catppuccin Mocha design tokens under the
shadcn-style names the apps already use (`bg-primary`, `text-muted-foreground`, `bg-info-light`), a Tailwind 4 theme,
Inter Variable that really loads, and React 19 components: Button, Badge, Alert, Input, Textarea, Select, Label, Field,
Legend, InfoTip, Tooltip, Table, Paper, Page with AppTitle, StickyActions, Paginated, Anchor, AppShell with NavLink and NavTree, GraphicSplit, History,
Diff with DiffLines, Dialog, ConfirmDialog, Menu with MenuItem, ErrorBoundary with ErrorScreen, Spinner, ResourceList, ResourceEdit, ToggleChip,
MultiSelect, SegmentedControl, Tabs, CopyButton, CodeBlock, MistakeList, PreviousNext, UsagePanel, formatting of numbers and times on Intl, a typed API client on openapi-fetch with ApiError, a
leave guard for unsaved changes with GuardedLink and LinkProvider, a reader of server-sent events, and, each under its own entry point,
FlowDiagram (a workflow diagram) and createQueryClient (a TanStack Query client).

Desktop only (16:9 and 21:9 screens), dark only. Every component is in Storybook (`just storybook`).

## Renamed from suwfrontstyle

The package was `@maniumek/suwfrontstyle` up to 0.1.0 and is now `@maniumek/suwfrontkit`: the same code under a new
name; the old package is deprecated. An app moves over with:

```sh
pnpm remove @maniumek/suwfrontstyle && pnpm add --save-exact @maniumek/suwfrontkit
```

then replaces `@maniumek/suwfrontstyle` with `@maniumek/suwfrontkit` in its imports and in `minimumReleaseAgeExclude`
of its `pnpm-workspace.yaml`. The CSS entry becomes:

```css
@import "tailwindcss";
@import "@maniumek/suwfrontkit/theme.css";
```

## Use it in an app

The app needs React 19, Tailwind 4.3 or newer with its Vite plugin, and pnpm.

```sh
pnpm add --save-exact @maniumek/suwfrontkit
```

`pnpm-workspace.yaml` of the app, so a release is installable on the day it comes out (pnpm 11 waits a day otherwise):

```yaml
minimumReleaseAgeExclude:
    - "@maniumek/suwfrontkit"
```

The app's CSS entry (`src/index.css`) is these two lines and nothing else of the theme (a third for the diagram, below):

```css
@import "tailwindcss";
@import "@maniumek/suwfrontkit/theme.css";
```

`theme.css` brings the tokens, `color-scheme: dark`, the base styles and Inter Variable (the app's bundler serves the
woff2 from the app's own origin, so `font-src 'self'` is enough), and it tells Tailwind where the components' classes
are. Never import it inside `layer()`, `supports()` or a media query: Tailwind then refuses its `@source`.

```tsx
import { AppShell, Button, NavLink, Page } from "@maniumek/suwfrontkit";
import { Building2, ChartLine, FileText } from "lucide-react";
import { Link } from "wouter";

export function Shell({ children }: { children: React.ReactNode }) {
    return (
        <AppShell
            appIcon={<ChartLine />}
            appTitle="myapp"
            home={(link) => <Link href="/" {...link} />}
            headerEnd={<span>signed in as maniumek</span>}
            panel={
                <nav aria-label="Main">
                    <NavLink asChild icon={<Building2 />} label="Companies" current>
                        <Link href="/" />
                    </NavLink>
                    <NavLink asChild icon={<FileText />} label="Theses" current={false}>
                        <Link href="/theses" />
                    </NavLink>
                </nav>
            }
            panelLabel="Navigation panel"
            storageKey="myapp.navigation-panel"
        >
            {children}
        </AppShell>
    );
}

export function Companies() {
    return <Page title="Companies" actions={<Button>Add a company</Button>} />;
}
```

- The header always shows the app's icon and title, as a link home; `appIcon` and `appTitle` are required, so an app without
  them does not compile. `home` renders that link with the app's router (`(link) => <a href="/" {...link} />` without one);
  whatever else the header needs goes to `headerEnd`, on the right.
- Every `NavLink` needs an `icon` and a `label`. The expanded panel shows both; the collapsed panel is a strip of the icons,
  each named by its label and showing it in a tooltip, with `aria-current` in both states. With `asChild` the router's link
  is the child, empty: NavLink puts the icon and the label into it.
- Nested navigation is a `NavTree` of at most three levels (`items: NavItem1[]`, each with `icon`, `label`, `href`, `current`,
  optional `title` and `items`; a fourth level does not compile), such as Bots, a bot, its tabs. Expanded, each level is
  indented by about 12 px behind a guide line from under its parent's icon, with 16 px icons below the first level, in the
  panel's unchanged width (a long label truncates and shows in full on hover). The active item has the highlight and
  `aria-current="page"`; each of its ancestors gets a lighter mark. Collapsed, the strip shows every first-level icon and, under
  the one holding the active page, only the active path (its second- and third-level icons) in one tinted rail. Its links are
  `href`s that move with the app's router under a `LinkProvider`. The app never indents by hand.
- The library ships no icons: pass any React element, an inline `<svg>`, an `<img>` or an icon set such as
  [lucide-react](https://lucide.dev/guide/packages/lucide-react). The shell sizes them (28 px in the header, 20 px in the panel).
- `AppShell` remembers the collapsed panel under `storageKey` in `localStorage`; it starts expanded. It knows no router:
  the app passes its own `<nav>`.
- `Page` fills the width (`width="full"`, for tables and charts on wide screens); `width="reading"` keeps forms and text at
  about 80 characters. Its `title` also names the browser tab (a React 19 `<title>`, which wins over the one in
  `index.html`); wrap the app once in `<AppTitle value="myapp">` and every tab reads `Companies · myapp`. Render one `Page`
  per screen: two at once give the document two titles.
- `ResourceList` and `ResourceEdit` are the two screens of a resource. They know no router and fetch nothing: links come in
  as addresses (`hrefOf`, `addHref`, `backHref`), drawn as `GuardedLink`s, which move with the app's router under a
  `LinkProvider` (below); data, state and callbacks come in as props; every label has an English default. `ResourceEdit` with
  `action` (or `onSubmit`) wraps its children in the form with the refusal and its `MistakeList`, Save and Cancel in
  `StickyActions`; without either the children stand alone. Its links ask before leaving unsaved changes; the app wraps
  `onCancel` with `mayLeave()` (below). `blockedByUsage(usedBy)` gives `deletion.blocked` its sentence ("Used in 3 places.
  Remove those references first.") while something still uses the resource, and `null` once nothing does.
- `ResourceEdit` saves through a React form action: `action` gets the form's `FormData`, sync or async, so the fields can be
  uncontrolled (`name` and `defaultValue`). While it runs, Save reads `Saving…` (`pendingLabel`) and is disabled, and a
  second submit is ignored. With `useActionState` the result of the save comes back as the refusal and the mistakes. An
  error thrown by the action goes to the nearest error boundary, as with every React action; after a successful one React
  resets the uncontrolled fields to their `defaultValue`.

    ```tsx
    async function saveCompany(_: Refused | null, form: FormData): Promise<Refused | null> {
        return api.saveCompany(form.get("name"));
    }

    function EditCompany({ company }: { company: Company }) {
        const [refused, save] = useActionState(saveCompany, null);
        return (
            <ResourceEdit
                title={`Company ${company.ticker}`}
                action={save}
                refusal={refused?.refusal ?? null}
                mistakes={refused?.mistakes ?? []}
            >
                <Input aria-label="Name" name="name" defaultValue={company.name} />
            </ResourceEdit>
        );
    }
    ```

    The old way, `onSubmit` with `saving`, still works: the app keeps the fields controlled and sets `saving` itself while it
    saves. Prefer `action` in new screens; one screen takes one of the two, never both.

- `ConfirmDialog` with an `onConfirm` that returns a promise runs it as a transition: the confirm button is busy
  (`pendingLabel`) and Cancel, Escape and a second confirm do nothing until it settles; it closes when the promise resolves
  and stays open when it rejects.
- `ConfirmDialog` with `confirmDisabled` keeps its confirm button disabled until the app says the answer is given, for example
  until the name of what is deleted is typed into an `Input` among its children. `Dialog` and `ConfirmDialog` take
  `width="wide"` (48rem instead of 32rem) for a body that needs it, such as a YAML definition or a plan. Their body scrolls on
  its own between the title and the actions. `Dialog` with `closable` has a Close button (`closeLabel`) beside its title.
- `Dialog` is a window to look at or to fill in (`role="dialog"`, closed by Escape and a click outside); `ConfirmDialog` asks one
  question with Cancel and Confirm (`role="alertdialog"`, closed only by its buttons).
- `Menu` lists actions under a button the app gives as `trigger` (`role="menu"`, named by that button, opened by a click,
  Enter, Space or the down arrow, walked with the arrows, closed by Escape and a click beside it, which give the focus back to
  the button, which stays highlighted while the menu is open); `align="end"` lines it up with the button's right edge, as for a profile at the right of a bar. A `MenuItem`'s
  `onSelect` runs once the menu has closed and the focus is back on the button, so a `Dialog` it opens gives the focus back
  there too; `disabled` shows an item that does not work yet.
- `Tooltip` shows a short explanation beside any element on hover or focus (`<Tooltip label="…"><Badge>…</Badge></Tooltip>`);
  `disabled` leaves the element alone. `InfoTip` stays the one for a help icon next to a label; its `help` is any node, such as
  a list, `onOpenChange` tells the app when it opens, for example to load that list only then, and `icon` replaces its "i",
  for example to tell a second tip beside the same label apart; `label` names its button in the app's own language
  (without it "About {about}").
- `Spinner` is the one way to say something is loading: a ring and its `label` as text (`<Spinner label="Loading the runs" />`),
  a status named by that label, in three sizes; a test finds it by that name. Paginated, ResourceList and ResourceEdit load with it.
- `Badge` takes `dot` for a status dot before its text, `dot="pulsing"` while something runs (the pulse only when motion is
  welcome).
- `Paper` with a `title` is a region named by its `h2`, for a titled card such as a History panel.
- `ErrorScreen` is the screen of a failure: the default fallback of `ErrorBoundary` with a retry button, or, in an app's own
  `fallback`, with the app's `title` and `actions` (links back, a reload) in place of the retry. `ErrorBoundary` with
  `resetKey` tries its children again by itself when the key changes while it shows a failure, and does nothing to a healthy
  screen; the kit knows no router, so the app passes what names the screen. Put it in the content of `AppShell`, so the panel
  stays when a screen fails:
  `<ErrorBoundary resetKey={pathname} fallback={({ error }) => <ErrorScreen error={error} title="This screen failed to open." actions={…} />}>`.
- `SegmentedControl` picks one of a few options, all visible (a radio group: `label`, `options`, `value`, `onValueChange`);
  clicking the checked option keeps it.
- `PreviousNext` is the Previous / counter / Next bar of `Paginated`, for any walk through a list (pages, current steps): a
  group named by its `label`, the `counter` text with figures of one width in a cell as wide as `widestCounter`, the widest
  text the caller can show (`Paginated` passes its last page), so a shorter counter never moves the buttons and leaves no
  gap; without `widestCounter` the cell is the counter's own width. `previousDisabled`, `nextDisabled`, an optional `reason` shown beside disabled buttons and
  read as their description, `size` `sm` (default) or `xs`, and English labels the app can replace.
- `UsagePanel` is the "Used by" / "Uses" pair of cards on a resource's edit screen (`ResourceEdit`'s `above`): `usage`
  (`{ usedBy, uses }` of the app's own entries, `null` while it loads, a `Spinner`), `failure` (an `Alert` in its place),
  `linkOf` saying once how an entry reads (`{ href, label, detail? }`; the link is an `Anchor`, so it moves with the router and
  asks `mayLeave()` under a `LinkProvider`), `showUses={false}` for a kind that can refer to nothing, and English labels the app
  can replace. An empty card says so ("Nothing uses this.", "This uses nothing."). Pair it with `blockedByUsage(usage.usedBy.length)`
  for the deletion.
- `CodeBlock` shows `code` in a block of monospace text with an icon `CopyButton` in its top right corner, named `copyLabel` and, once
  copied, `copiedLabel` (`Copied` without it), for a command, an address or an entry the reader pastes elsewhere.
- `CopyButton` copies its `value` to the clipboard and reads `Copied` until the value changes; it takes the props of `Button`.
  With `icon` it shows a copy icon instead of its label, which then names it and shows on hover, and a check mark once copied.
- Choosing several values: `MultiSelect` searches a list and keeps a chosen value that is no longer offered; it takes
  `options`, `value` and `onValueChange` from the app and gives the value back in the order of the options. Give it a visible
  label with `Field` and `Label` around it. `ToggleChip` is one on/off chip; `help` explains it in a tooltip.
- Pin the exact version: every change of the look is a pull request in the app, through its own tests.

## Calling the server

`createApi<paths>()` is an [openapi-fetch](https://openapi-ts.dev/openapi-fetch/) client typed by the `paths` that
openapi-typescript generates from the app's contract, whose paths already start with `/api`, on the page's own origin
(`baseUrl` for another server; every option
of openapi-fetch's `createClient` passes through, so a header or a middleware is set there). `dataOf(call)` gives the data of
a call, `undefined` for 204, or throws `ApiError` for any status that is not 2xx: its `status`, the ProblemDetails body as
`problem` (the app reads its own extensions from it), and a message from `detail`, else the messages of a validation
problem's `errors`, else `title`, else the status line.

```ts
import { ApiError, createApi, dataOf } from "@maniumek/suwfrontkit";

import type { paths } from "./openapi";

export const api = createApi<paths>();

export const companyOf = (ticker: string, signal: AbortSignal) =>
    dataOf(api.GET("/api/companies/{ticker}", { params: { path: { ticker } }, signal }));

export const isMissing = (error: unknown) => error instanceof ApiError && error.status === 404;
```

A function like `companyOf` is what a TanStack Query `queryFn` or a form action calls: it takes the query's `signal`, throws a
real `Error` for the error boundary or the refusal, and needs no `!` on its data.

- The client resolves the contract's paths against the page's address and calls the page's `fetch` at the moment of each call,
  so a component that calls the server works in a jsdom unit test, and `vi.stubGlobal("fetch", …)` reaches it even after the
  client was made.
- A refusal in the shared format (below) is read with `code` and `mistakes`; any other extension of the app is still read from
  `problem`.
- Moving an app over: delete its own hand-written client; each `request<T>("/notes/1")` becomes
  `dataOf(api.GET("/api/notes/{id}", { params: { path: { id } } }))` (a body goes as `body`, unserialized; the query as
  `params.query`), and `new ApiError(message)` in tests becomes `new ApiError(status, { detail: message })`.
- With TanStack Query, take the client from `createQueryClient()` (below); `retryUnlessRefused(failures, error)` is its `retry`, for
  an app that builds its own `QueryClient`.

## Refusals

A server on suwbackkit refuses a request in one shared shape (its `Suwbackkit.Server` README owns the format): an RFC 9457
ProblemDetails with two extension members.

| Member                     | Type                        | Meaning                                                                                               |
| :------------------------- | :-------------------------- | :---------------------------------------------------------------------------------------------------- |
| `code`                     | string, always on a refusal | why the request was refused, a stable dotted word (`resource.stale`); branch on it, never on the text |
| `mistakes`                 | array, optional             | one item per thing that is wrong                                                                      |
| `mistakes[].code`          | string                      | the kind of this mistake                                                                              |
| `mistakes[].message`       | string                      | what is wrong, in a sentence                                                                          |
| `mistakes[].fix`           | string                      | what to do about it, in a sentence, never empty                                                       |
| `mistakes[].at`            | string, optional            | where it applies, in the app's own terms: a field path, a step id, a resource id                      |
| other members of a mistake | any                         | the app's own detail (a stage, related items), kept as sent                                           |

`ApiError` reads it: `error.code` (`null` when the answer carries none) and `error.mistakes` (only the items with a code, a message and
a fix, each with `at` and its other members). Reading never throws: a server failure (500, 503), a body that is not JSON or no body
gives no code and no mistakes.

`refusalReader<Code>()` gives `codeOf(error)` and `mistakesOf(error)`, which read the same from anything a `catch` or a query's
`error` holds, typed by the app's enum of codes from its contract, without a cast in the app; `refusalReader<Code, MistakeCode>()`
types the mistakes' codes by a second enum, for an app whose mistakes have codes of their own. Make it once, next to the app's `api`:

```ts
import { refusalReader } from "@maniumek/suwfrontkit";

export const { codeOf, mistakesOf } = refusalReader<components["schemas"]["RefusalCode"]>();

if (codeOf(error) === "resource.stale") offerReload();
const byStep = Map.groupBy(mistakesOf(error), (mistake) => mistake.at);
```

`<MistakeList mistakes={error.mistakes} />` lists them, one item each: where it applies (`at`, when present), what is wrong and
what to do. Put it inside the app's `Alert` with the refusal's sentence; `ResourceEdit` already does.

## TanStack Query

`createQueryClient()` from `@maniumek/suwfrontkit/query` is a [TanStack Query](https://tanstack.com/query/latest) v5 `QueryClient`
with the defaults our apps share. TanStack Query is an optional peer, so the entry point is its own and an app without it installs
nothing:

```sh
pnpm add --save-exact @tanstack/react-query
```

```tsx
import { createQueryClient } from "@maniumek/suwfrontkit/query";
import { QueryClientProvider } from "@tanstack/react-query";

<QueryClientProvider client={createQueryClient()}>
    <App />
</QueryClientProvider>;
```

- A refusal (a 4xx `ApiError`, such as a 404) shows at once instead of after three retries; a failure that may pass (a 5xx, the
  network) is asked again at most twice (`retry: retryUnlessRefused`).
- A query is never read again because the window got the focus back or the network came back (`refetchOnWindowFocus` and
  `refetchOnReconnect` off): such a refetch would put the server's data into a form with unsaved changes. The app reads again when
  it knows something changed, with `invalidateQueries`, for example on a live-update message.
- Each call gives a new client: make one in `main.tsx`, and one per test. A test that wants no retries at all keeps its own
  `new QueryClient({ defaultOptions: { queries: { retry: false } } })`.

## Leaving unsaved changes

`useLeaveGuard(dirty)` in a form with unsaved changes makes the browser ask before the tab is closed or reloaded, and makes
`mayLeave()` ask "Discard the changes you have not saved?" (or the question passed as the second argument) before the app
navigates: the app calls it in its links, Back and Cancel, and goes on only when it returns `true`. `useLeaveGuardActive()`
tells any component whether a guard is on, for example to disable "Change id" until the form is saved. Code outside React
reads the same with `isLeaveGuardActive()` and hears each change through `onLeaveGuardChange(listener)`, which returns the
function that stops listening: a live-update channel uses them to skip a reload or a navigation while a form is unsaved, and to
tell the server the tab has unsaved changes. The guard knows no router; one form at a time holds it.

`LinkProvider` takes the app's router once, at the root: its `navigate` is what a plain left click on a link calls instead of
loading the page. Under it, `Anchor`, `GuardedLink` (an unstyled link, for a link drawn as a `Button`) and the links of
`ResourceList` and `ResourceEdit` ask `mayLeave()` and then move with the router, while staying real links (`<a href>`) a
user can open in a new tab. Only a path of the app (`/companies`) moves with the router; a full address, a `#fragment` and a
reload stay the browser's. Without a `LinkProvider` they are plain links, the browser loads the page and asks before unloading
unsaved changes itself: an app without a router needs none.

```tsx
import { Anchor, LinkProvider, ResourceEdit } from "@maniumek/suwfrontkit";
import { useLocation } from "wouter";

function App() {
    const [, navigate] = useLocation();
    return (
        <LinkProvider navigate={navigate}>
            <Screens />
        </LinkProvider>
    );
}

<ResourceEdit title="Company ASML" backHref="/companies">
    <Anchor href="/theses/asml">The thesis</Anchor>
</ResourceEdit>;
```

- A click with Ctrl, Cmd, Shift or Alt, the middle button, a `target` other than `_self` and a `download` link are the browser's:
  they open the address as a plain link would, without asking, because the form stays where it is.
- The app's own `onClick` runs first; when it calls `preventDefault()`, the link does nothing more.
- A router link the app keeps (wouter's `<Link>` in a navigation panel) asks the guard in its own `onClick`:
  `onClick={(event) => { if (!mayLeave()) event.preventDefault(); }}`; wouter already leaves modified clicks to the browser.

## Server-sent events

`readServerSentEvents<Events>(body)` reads a stream of [server-sent events](https://html.spec.whatwg.org/multipage/server-sent-events.html)
from a response body, typically the answer to a POST, which `EventSource` cannot send. It yields `{ name, data }` per event, with
`data` read as JSON and both typed by `Events`, an object type whose keys are the event names, as the app's contract describes them:

```ts
import { dataOf, readServerSentEvents } from "@maniumek/suwfrontkit";

type ReplyEvents = components["schemas"]["ReplyEvents"];

const body = await dataOf(api.POST("/api/conversations/{id}/messages", { …, headers: { accept: "text/event-stream" }, parseAs: "stream" }));
for await (const event of readServerSentEvents<ReplyEvents>(body)) {
    if (event.name === "done") return event.data;
    onPart(event.data);
}
```

- Lines end with LF or CRLF; comments (`: keep alive`) and events without data are skipped; several `data:` lines are joined with a
  line break; an event without an `event:` line is named `message`, as the standard says.
- An event the stream ends in the middle of is dropped; what the stream's end means (finished, or broken off) is the app's to decide.
- An error of the connection, or data that is not JSON, is thrown from the loop. Leaving the loop early cancels the stream.

## Texts and dates

Every text a component shows on its own (a heading of a list, an empty state, "Previous", "Next") is English by default
and comes from a `labels` prop that takes any of them, so an app in another language passes its words once:

```tsx
<History
    entries={entries}
    locale="pl-PL"
    labels={{ list: "Historia", empty: "Brak zmian.", details: "Szczegóły", previous: "Wstecz", next: "Dalej" }}
/>
```

Dates are formatted with `Intl.DateTimeFormat` in the `locale` and `timeZone` the app passes (the browser's when it
passes none). The library holds no translations and no date library.

## History

`History` lists changes newest first as the app orders them: when (`at`, a `Date` or an ISO string), who (`who`, left out
when the app records no author), what happened
(any node, such as a `Badge` and a sentence), and optionally `details` folded under a `<details>` and `actions` (for
example a button that shows a `Diff`). It fetches nothing.

- The whole list given: it pages through it by itself, `pageSize` entries a page (20 by default).
- One page from the server: pass that page's `entries` with `total` (all entries), or with `hasNext` when the total is
  unknown, and `page` with `onPageChange`; `loading` and `failure` show in place of the entries.
- `page` with `onPageChange` makes the paging controlled; without them it keeps the page itself. With no entries it says so
  (`labels.empty`).
- When everything fits on one page: given the whole list, no paging is drawn; paged by the app (`page`, `total` or
  `hasNext` passed), the controls are hidden but keep their space, so a second page moves nothing above them. An empty
  first page holds no such space.

## Diff

`<Diff before={old} after={new} />` shows the lines removed and added between two texts, unified (`view="unified"`, the
default) or side by side (`view="split"`), with long unchanged runs folded to `context` lines around each change (3 by
default; `Infinity` folds nothing). Lines are compared with [jsdiff](https://github.com/kpdecker/jsdiff), ignoring a
missing newline at the end and Windows line endings.

`<DiffLines lines={lines} />` draws lines a server has already compared, in the same look: each line is `{ change, text }`
with `change` one of `same`, `added`, `removed`, or `folded` for a run the server left out (its `text` says so, such as
`8 unchanged lines`).

## Workflow diagram

`FlowDiagram` draws nodes in rows and columns joined by arrows, on [React Flow](https://reactflow.dev) 13. React Flow is
heavy, so the diagram has its own entry point and React Flow is an optional peer: an app without a diagram installs
neither.

```sh
pnpm add --save-exact @xyflow/react
```

```css
@import "tailwindcss";
@import "@maniumek/suwfrontkit/theme.css";
@import "@maniumek/suwfrontkit/diagram.css";
```

```tsx
import { FlowDiagram, type DiagramEdge, type DiagramNode } from "@maniumek/suwfrontkit/diagram";

const nodes: DiagramNode[] = [
    { id: "intake", name: "Collect documents", row: 0, column: 0, icon: "✋", details: <Badge variant="success">Done</Badge> },
    { id: "check", name: "Check arrears", row: 1, column: 0 },
];
const edges: DiagramEdge[] = [{ from: "intake", to: "check", label: "yes" }];

<FlowDiagram nodes={nodes} edges={edges} label="Diagram of the procedure" selectedId={step} onNodeClick={setStep} />;
```

- A node has a name, a place (`row`, `column`) and optionally an `icon`, `marks` beside the name, `details` on a second
  line (a state badge, a deadline) and `muted`. An edge of `kind: "data"` is dashed, with its label by the target.
- The diagram does not zoom or pan: it is drawn at scale 1 and its frame scrolls. `focusId` scrolls a node into view,
  again whenever `focusRequest` changes. With `onNodeClick` every node is a button.
- `diagram.css` brings React Flow's base styles and points its colours at the theme's tokens.
- `GraphicSplit` puts a page's data on the left and a graphic, such as the diagram, on the right, held in view while the
  data scrolls.

### Moving to the AppShell with icons

A breaking change: the header and the navigation now require icons.

- `header` is gone. Pass `appIcon` (the app's icon), `appTitle` (its name) and `home` (the link to the start page); anything
  else that was in the header goes to `headerEnd`.
- `NavLink` takes `icon` and `label`; the text no longer goes in its children. `<NavLink href="/" current>Companies</NavLink>`
  becomes `<NavLink href="/" icon={<Building2 />} label="Companies" current />`, and with `asChild` the router's link stays
  the child, without text: `<NavLink asChild icon={<Building2 />} label="Companies" current><Link href="/" /></NavLink>`.
- The panel stays in the page when collapsed (as the strip of icons): a test that expected the navigation to disappear now
  finds the links by their labels.

## Develop

[docs/development.md](docs/development.md): requirements, commands, working next to an app with `link:`. The quality gate is
[suwgate](https://github.com/Manomenu/suwgate) (`pnpm exec suwgate check`, configured in `suwgate.yml`).
Rules for changing the library: [AGENTS.md](AGENTS.md). How it is built: [docs/architecture.md](docs/architecture.md).

## Release

Changesets and npm trusted publishing from GitHub Actions (`.github/workflows/ci.yml`, which calls suwgate's reusable gate
and release workflows and keeps the publish job): a pull request that changes `src/` carries its version (`just changeset`),
and its merge makes CI publish it with provenance.

The first version is published by hand, once, because npm configures a trusted publisher on a package that exists:

1. Create the public GitHub repository Manomenu/suwfrontkit and push `master`. In its Settings, Actions, General, allow
   GitHub Actions to create and approve pull requests.
2. On this machine, logged in to npm as `maniumek` with two-factor authentication: `npm login`, then
   `pnpm publish --access public`. This publishes the version in `package.json` (`prepack` builds `dist/` first).
3. On npmjs.com, the package's Settings, Trusted Publisher, GitHub Actions: organization or user `Manomenu`, repository
   `suwfrontkit`, workflow filename `ci.yml`, no environment, and allow `npm publish` (new configurations allow only
   staged publishing until it is ticked).
4. Within two days (an unused configuration expires): merge a pull request that carries a versioned changeset
   (`just changeset`). CI publishes its version through OIDC, with provenance.
5. Then, in the package's Settings, Publishing access: require two-factor authentication and disallow tokens.

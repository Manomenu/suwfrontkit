# @maniumek/suwfrontkit

## 0.22.0

### Minor Changes

- `Tabs` takes `disabledBecause` on a tab instead of `disabled`: the sentence greys the tab out and shows when the pointer or the keyboard focus rests on it (the arrow keys no longer skip it), so no tab is ever grey without saying why. Replace `disabled: empty` with `disabledBecause: empty ? "why it is empty" : undefined`.

## 0.21.0

### Minor Changes

- `Dialog` takes `titleLead`, shown just before its title, like `Page`: a window can start with the icon of the button that opened it.

## 0.20.1

### Patch Changes

- The kit uses no React effect hook: `useLeaveGuard` registers through `useSyncExternalStore`, `FlowDiagram` scrolls to the focused node and `MultiSelect` to the active option from a ref callback. Behaviour and API unchanged.

## 0.20.0

### Minor Changes

- `Tabs` takes `disabled` on a tab: a tab with nothing to show yet is greyed out and cannot be chosen, by pointer or arrow keys, while it keeps its place in the row, so the row does not move when its content appears.

## 0.19.0

### Minor Changes

- Tabs: a row of tabs over one panel, for a page split into parts the reader switches between (`role="tablist"`, arrow keys, the chosen tab underlined). A tab may carry an `aside` after its label, which the app composes itself, such as a `Badge` with the unread threads of a company.

## 0.18.0

### Minor Changes

- Page takes `titleLead`, what stands just before the title, such as the logo of the thing the page is about.

## 0.17.1

### Patch Changes

- A disabled ghost `Button` keeps no background: its text greys out and nothing else, so a control with nowhere to go (a back arrow at the start) draws less attention than an enabled one instead of more.

## 0.17.0

### Minor Changes

- Menu with MenuItem: a list of actions under a button the app gives (`role="menu"`, keyboard and Escape, the focus back on the button). An item's `onSelect` runs once the menu has closed, so a Dialog it opens returns the focus to that button. A ghost or outline Button stays highlighted while the menu it opens is open, so the menu is seen to come from it.
- CodeBlock: code in a monospace block with a copy icon in its top right corner, for an entry, a command or an address the reader pastes elsewhere. CopyButton takes `icon`: a copy icon instead of its label, which names it and shows on hover.

## 0.16.2

### Patch Changes

- 4cc2d04: `History` paged by the app holds no space for its hidden page controls when its first page has no entries: only the empty
  sentence shows, as before 0.16.1. A first page with entries still keeps the hidden controls' space.

## 0.16.1

### Patch Changes

- a9143bc: `History` paged by the app (it passes `page`, `total` or `hasNext`) keeps its page controls on the only page too, hidden but
  holding their space, so the entries above do not jump when a second page appears. Given the whole list and none of these, it
  still draws no controls while every entry fits on one page.

## 0.16.0

### Minor Changes

- 21d9627: `ErrorBoundary` takes `resetKey`: while it shows a failure, a new key renders its children again by itself; a healthy screen is
  left alone. An app passes `resetKey={pathname}` and deletes its own fallback that remembered the failed address and called
  `retry()`. A `HistoryEntry` may leave out `who`, for an app that records no author.

## 0.15.0

### Minor Changes

- 79fc421: `InfoTip` takes `label`, the accessible name of its button, for an app that is not in English; without it the name stays "About {about}".

## 0.14.0

### Minor Changes

- ecfea2f: `UsagePanel`: the "Used by" / "Uses" cards of a resource's edit screen, which alfusion and suwagcms each had as a copy. It takes
  the app's own entries (`usage: { usedBy, uses } | null`, `null` while loading) and `linkOf(entry) => { href, label, detail? }`,
  shows a `Spinner` while loading, the `failure` as an `Alert`, an empty card's sentence, links that move with the router under a
  `LinkProvider`, `showUses={false}` for a kind that can refer to nothing, and `labels` for other texts. An app deletes its
  `usagePanel.tsx` and passes `linkOf` where it passed `hrefOf`.

## 0.13.0

### Minor Changes

- 3f26b98: `PreviousNext` takes `widestCounter`, the widest text its counter can show, and reserves exactly that width in place of
  the fixed 16ch slot, so a short counter ("1/1") no longer leaves a wide gap between the buttons, and a changing counter
  still never moves them. `Paginated` passes its last page ("Page 12 of 12"). An app whose counter changes width (other
  than `Paginated`) passes `widestCounter`; without it the counter takes its own width and the Next button moves with it.

## 0.12.0

### Minor Changes

- a1f0363: `InfoTip` takes an `icon` (any node, the "i" by default), so two tips beside one label, such as a hint and where a field is
  used, can be told apart. An svg icon without a `size-` class is sized like the "i".

## 0.11.1

### Patch Changes

- 30e1b17: Fix 0.11.0 for the Vite dev server: `dist/appShell/NavTree.js` imported `./navTree.js`, a file whose name differed only in case,
  and esbuild's pre-bundling took one for the other ("No matching export … holdsCurrent"). The types module is now `navItems.js`;
  nothing exported changes. A guard of the library now refuses two files whose built names differ only in case.

## 0.11.0

### Minor Changes

- 1d9cf35: `PreviousNext`: the Previous / counter / Next bar of `Paginated`, as a component of its own, for any walk through a list. Its
  counter sits in a slot of a fixed width with tabular figures, so a counter text that changes length ("1 of 1", "12 current
  steps") never moves the buttons. `previousDisabled`, `nextDisabled`, an optional `reason` (shown beside disabled buttons and
  read as their description), `size` `sm` or `xs`. `Paginated` draws its bar with it: the page counter is muted and its buttons
  sit 0.5rem from it (was 0.75rem). Nothing is removed.
  
  `NavTree`: nested navigation in the AppShell's panel, at most three levels, typed (`NavItem1`, `NavItem2`, `NavItem3`), so a
  fourth level is a compile error. Expanded: each level indented by about 12 px behind a guide line, 16 px icons below the first
  level, the panel's width unchanged, long labels truncated with the full text on hover; the active item highlighted with
  `aria-current="page"`, its ancestors lightly marked. Collapsed: every first-level icon, and under the one holding the active page
  only the active path, in one tinted rail. An app deletes its hand-made nested lists and passes its tree. `NavLink` (and so the
  tree) moves with the app's router under a `LinkProvider`.

## 0.10.0

### Minor Changes

- ee71b82: Fewer components, each with one job, and the few general props that let the apps delete their near-copies. Breaking: three
  exports and three render props are gone.
  
  Removed, and what an app writes instead:
  
  - `ChipFilter`: `MultiSelect` inside `Field` (or `Label`) for a visible label.
  - `StatusBadge`: `<Badge variant="success" dot>`; the `pending` status is `<Badge variant="info" dot="pulsing">`. The `Status`
    type is gone with it.
  - `Panel`: `<Paper title="History">`, the same region named by its `h2`.
  - `ResourceList`'s `link` and `add` render props: `hrefOf={(row) => …}` and `addHref`. `ResourceEdit`'s `back`: `backHref`.
    The links are `GuardedLink`s that move with the app's router under a `LinkProvider`.
  - `GuardedLink`'s `navigate` prop: wrap the app once in `<LinkProvider navigate={navigate}>` (wouter's `useLocation()[1]`); an
    app wrapper that bound `navigate` (such as an `AppLink`) is deleted.
  - `ResourceEdit`'s `mistakes` are the refusal's `Mistake`s (`error.mistakes`), no longer strings.
  
  Added:
  
  - `LinkProvider`: the app's `navigate`, once, at the root. Under it `Anchor`, `GuardedLink`, `ResourceList` and `ResourceEdit`
    ask `mayLeave()` and move with the router on a plain click on a path of the app; without it they stay plain links, so an app
    without a router needs none.
  - `MistakeList`: the mistakes of a refusal, each with `at`, message and fix. `blockedByUsage(usedBy)`: the sentence that blocks a
    deletion while something uses the resource.
  - `DiffLines`: draws lines a server already compared (`same`, `added`, `removed`, `folded`) in the look of `Diff`.
  - `Badge` `dot`, `Paper` `title`, `ErrorScreen` `actions` (in place of the retry, for an app's own fallback), `InfoTip` `help` as
    any node with `onOpenChange`, `ToggleChip` `help` (a tooltip), `Dialog` `closable` with `closeLabel`, and
    `refusalReader<Code, MistakeCode>()` for mistakes with codes of their own.
  
  Changed look:
  
  - `Spinner` shows its `label` as text beside the ring; Paginated, ResourceList and ResourceEdit load with it instead of a line of
    text. A test that found `Loading…` by its text still does; `getByRole("status", { name })` finds it too.
  - The body of `Dialog` and `ConfirmDialog` scrolls on its own between the title and the actions (`data-slot="dialog-body"`).

## 0.9.0

### Minor Changes

- dc4f30f: Three building blocks the apps each carried a copy of; nothing is removed or renamed.
  
  - `createQueryClient()` from the new entry point `@maniumek/suwfrontkit/query`: a TanStack Query v5 client that retries with
    `retryUnlessRefused` and never refetches on window focus or reconnect. `@tanstack/react-query` (^5) is an optional peer. An app
    deletes its own `src/api/queryClient.ts` and imports this one; tests that only checked those defaults move to the kit.
  - `GuardedLink`: a real `<a href>` that asks `mayLeave()` before it calls the app's `navigate`; Ctrl, Cmd, Shift, Alt and middle
    clicks, `target` and `download` stay the browser's. Return it from the `link`, `add` and `back` props of `ResourceList` and
    `ResourceEdit` in place of a `<button>` that called `mayLeave()` and navigated.
  - `readServerSentEvents<Events>(body)`: a typed reader of a server-sent-event stream, for the answer of a POST, yielding
    `{ name, data }` with the data read as JSON.
- c99a312: `ApiError` reads the shared refusal format of suwbackkit servers: `error.code` (`string | null`) and `error.mistakes` (each with
  `code`, `message`, `fix`, `at` when given, and the app's own members), plus `refusalReader<Code>()`, whose `codeOf(error)` and
  `mistakesOf(error)` read any caught value, typed by the app's enum of codes. An answer that is not a refusal reads as no code and no mistakes; a
  mistake without its fix is left out. An app deletes its own `codeOf` and `mistakesOf` helpers that dug into `problem`; nothing is
  removed or renamed.

## 0.8.0

### Minor Changes

- 2312e3e: New pieces for moving suwageval off Mantine, none breaking:
  
  - `Tooltip`: a short explanation beside any element on hover or focus; `disabled` leaves the element alone.
  - `Spinner`: a status named by its `label`, in the sizes `md`, `sm` and `xs`.
  - `SegmentedControl`: one of a few options, all visible, as a radio group.
  - `CopyButton`: copies its `value` and reads `Copied` until the value changes.
  - `ConfirmDialog` takes `confirmDisabled` (for example until a name is typed); `Dialog` and `ConfirmDialog` take `width="wide"`.

## 0.7.0

### Minor Changes

- 56526b4: `isLeaveGuardActive()` and `onLeaveGuardChange(listener)`: code outside React (a live-update channel, for example) reads whether a leave guard is on and hears each change. Nothing an app must change.

## 0.6.0

### Minor Changes

- 5ea0afe: `retryUnlessRefused(failures, error)`, the `retry` of a TanStack Query `QueryClient`: a 4xx `ApiError` (a refusal, such as a 404) is never
  asked again, any other failure (a 5xx, the network) at most twice. Apps holding their own copy (suwagcms's `retriesOnlyWhatMayPass`) can
  replace it; nothing else changes.

## 0.5.1

### Patch Changes

- 762716b: `createApi` resolves the contract's paths against the page's address itself and calls whatever `fetch` the page has at the
  moment of the call. Components that call the server now work in a jsdom unit test (Node's `Request` refuses a relative URL)
  and see a `fetch` the test stubs after the client was made. Nothing changes in the browser; a `Request` or `fetch` passed in
  the options still wins.

## 0.5.0

### Minor Changes

- 9d49276: A typed API client and a leave guard, taken from the apps' own copies; nothing is removed or renamed.
  
  - `createApi<paths>(options?)`: an openapi-fetch client typed by the `paths` of the app's contract, on the page's own origin (the contract's paths carry `/api`);
    `dataOf(call)` gives a call's data (`undefined` for 204) or throws `ApiError`, which carries `status`, the ProblemDetails
    body as `problem`, and a message from `detail`, a validation problem's `errors`, `title` or the status line. openapi-fetch
    comes as a dependency of the kit.
  - `useLeaveGuard(dirty, question?)`, `mayLeave()` and `useLeaveGuardActive()`: ask before the page or the screen is left with
    unsaved changes (the browser's own prompt on close and reload, `window.confirm` before in-app navigation).
  
  Migration: an app may delete its own `src/api/client.ts` and `leaveGuard.ts` and import these instead; with its paths generated
  by openapi-typescript, `request<T>("/companies/ASML")` (on `/api`) becomes
  `dataOf(api.GET("/api/companies/{ticker}", { params: { path: { ticker: "ASML" } } }))`.

## 0.4.0

### Minor Changes

- 0569d74: React 19 actions and per-screen tab titles, with no prop removed:
  
  - `ResourceEdit` takes `action`, a React form action (`(formData: FormData) => void | Promise<void>`, sync or async, the
    dispatcher of `useActionState` included). Save reads `useFormStatus`: while the action runs it shows `pendingLabel`
    ("Saving…" by default), is disabled and busy, and a second submit is ignored. The fields can be uncontrolled (`name` with
    `defaultValue`); React resets them to their `defaultValue` after a successful save and sends an error the action throws
    to the nearest error boundary.
  - `ConfirmDialog` runs a confirmation that returns a promise as a transition (`useTransition`). It looks and behaves as
    before: a busy confirm button, Cancel and Escape disabled until it settles, closed when it resolves, open when it rejects.
  - `Page` renders its `title` as the document's `<title>` too, so the browser tab names the screen (ResourceList and
    ResourceEdit get it through Page). The new `AppTitle` context adds the app's name: `<AppTitle value="myapp">` around the
    app gives `Companies · myapp`.
  
  Migration: nothing breaks. `onSubmit` with `saving` keeps working the old way (controlled fields, `saving` set by the app,
  Save disabled while it is true). Prefer `action` in new and touched screens: pass the action instead of `onSubmit`, give
  each field a `name` and a `defaultValue` instead of `value` and `onChange`, and drop the `saving` state. A screen takes one of
  the two; passing `action` together with `onSubmit` or `saving` is a type error. An app whose `index.html` sets a `<title>`
  keeps it as the title of screens without a `Page`.

## 0.3.0

### Minor Changes

- 599098b: A clearer look in three places, with no change of props:
  
  - The current item of the navigation panel has a mauve bar on its left and a `surface1` background (the `accent` token), in
    the expanded panel and in the collapsed strip, instead of the faint `primary-light` tint.
  - Dialog and ConfirmDialog dim the page behind them with the new `backdrop` token (crust at 80%) instead of `background` at
    70%, which hardly showed on a page of the same colour.
  - The destructive Button, and with it the confirm button of a destructive ConfirmDialog and the delete button of
    ResourceEdit, is red (`destructive` with the new `destructive-foreground`, `destructive-hover` on hover) instead of dark
    maroon (`destructive-light`). Alert, Badge and Diff keep their `destructive-light` tints.
  
  New tokens: `--backdrop`, `--destructive-foreground`, `--destructive-hover` (and their `--color-*` utilities). No token is
  removed or renamed. An app that records screenshots of these components records them again.

## 0.2.0

### Minor Changes

- 096cb42: AppShell and NavLink require icons: the header shows the app's icon and title as a link home, and the collapsed panel is a strip of the navigation icons with their names in tooltips.
  
  **Breaking.** What an app changes:
  
  - `AppShell`: `header` is removed. Pass `appIcon` (a React element: an inline SVG, an `<img>`, an icon from lucide-react), `appTitle` (the app's name) and `home`, a render prop that draws the link to the start page with the app's router: `home={(link) => <Link href="/" {...link} />}`, or `home={(link) => <a href="/" {...link} />}` without one. Anything else that was in the header goes to the optional `headerEnd`, on the right.
  - `NavLink`: `icon` and `label` are required, and the text no longer goes in the children. `<NavLink href="/" current>Companies</NavLink>` becomes `<NavLink href="/" icon={<Building2 />} label="Companies" current />`; with `asChild` the router's link stays the child, empty: `<NavLink asChild icon={<Building2 />} label="Companies" current><Link href="/" /></NavLink>`.
  - The collapsed panel no longer removes the navigation: it shows the icons, each named by its label (`aria-label`) with `aria-current` kept. A test that expected the navigation to vanish after collapsing finds the links by their labels instead.
- 5b582e7: Components to choose and filter: `ToggleChip` (one on/off chip, `aria-pressed`, controlled by `pressed` and `onPressedChange`), `ChipFilter` (a short fixed list of options as toggle chips, with a count of the chosen ones and a clear button) and `MultiSelect` (a combobox that searches the options and chooses several, with full keyboard support, removable chips and a clear button; it takes `id`, `aria-invalid` and `aria-describedby` from `Field`). Both lists take `options`, `value` and `onValueChange` and give the value back in the order of the options; every text they show is a prop with an English default.
- 8b865bd: Feedback blocks:
  
  - `Dialog`: a modal dialog on Radix Dialog (focus trap, Escape, focus back to what opened it, named by its `title`, described by its `description`), controlled with `open` and `onOpenChange`, its body in `children` and its buttons in `actions`.
  - `ConfirmDialog`: asks before an action on Radix Alert Dialog; starts on Cancel, `variant="destructive"` for an action that destroys, labels as props (`confirmLabel`, `cancelLabel`, `pendingLabel`). When `onConfirm` returns a promise it waits: the confirm button is busy, Cancel and Escape do nothing, and the dialog closes when the promise resolves or stays open when it rejects.
  - `ErrorBoundary`: catches a render error below it and shows `ErrorScreen` with a "Try again" that resets it, or the app's own `fallback({ error, retry })`; `onError(error, info)` reports it. A new `key` (for example the route) resets it too.
  - `ErrorScreen`: what failed and a button to try again, labels as props (`title`, `retryLabel`).
  - `StatusBadge`: the state of something as a Badge with a dot, `status` one of success, warning, danger, info, neutral and pending (in the info colours, its dot pulses).
  - Formatting on Intl, with a dash for nothing: `formatDateTime` ("2026-11-18 04:41", the computer's own time zone), `formatDate`, `formatTime`, `formatPercent` ("66.7%") and `formatSeconds` (milliseconds as "9.8 s").
- 283677b: ResourceList and ResourceEdit, the list and the edit screen of a resource, built from Page, Table, Paginated, Paper,
  StickyActions, Alert, Anchor, Button and ConfirmDialog. Rows open and Add leads through the app's own links (render
  props), so no router is needed. ResourceEdit draws the form's footer (refusal with its mistakes, Save, Cancel) in
  StickyActions, and Delete asks first in a ConfirmDialog; an `onDelete` that returns a promise keeps the dialog busy
  until it settles.
- 157019f: Three larger blocks:
  
  - `FlowDiagram`, a workflow diagram on React Flow 13 (nodes in rows and columns, flow and data edges with labels, a selected node, a node scrolled into view, no zoom or pan), under its own entry point `@maniumek/suwfrontkit/diagram` with `@maniumek/suwfrontkit/diagram.css`. `@xyflow/react` is an optional peer dependency: an app without a diagram installs nothing new. With it, `GraphicSplit` puts a page's data on the left and a graphic on the right.
  - `History`, a list of changes (when, who, what, folded details, actions such as "show the diff") with an empty state, dates formatted with `Intl` in the app's locale and time zone, and paging through `Paginated`: by itself over a whole list, or one page from the server with a total or a `hasNext` flag, controlled or not.
  - `Diff`, the lines removed and added between two texts, unified or side by side, with long unchanged runs folded; lines are compared with jsdiff (`diff`, now a dependency).
  
  `Paginated` takes `labels` (Previous, Next, the page line, Loading…) and a `hasNext` flag on `Paging` for a list whose total is unknown. Texts of the new components are English by default and every one is a `labels` prop.

## 0.1.1

### Patch Changes

- ec8cb1b: The package is now @maniumek/suwfrontkit; @maniumek/suwfrontstyle is deprecated. The same code under a new name: an app moves over with `pnpm remove @maniumek/suwfrontstyle && pnpm add --save-exact @maniumek/suwfrontkit` and imports `@maniumek/suwfrontkit/theme.css` and `@maniumek/suwfrontkit`.

## 0.1.0

### Minor Changes

- ba4dd1d: First release: Catppuccin Mocha tokens and Tailwind 4 theme (theme.css), Inter Variable loaded from the package, and the components Button, Badge, Alert, Input, Textarea, Select, Label, Field, Legend, InfoTip, Table, Paper, Panel, Page, StickyActions, Paginated, Anchor, AppShell and NavLink.

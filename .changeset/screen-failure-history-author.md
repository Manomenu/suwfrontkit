---
"@maniumek/suwfrontkit": minor
---

`ErrorBoundary` takes `resetKey`: while it shows a failure, a new key renders its children again by itself; a healthy screen is
left alone. An app passes `resetKey={pathname}` and deletes its own fallback that remembered the failed address and called
`retry()`. A `HistoryEntry` may leave out `who`, for an app that records no author.

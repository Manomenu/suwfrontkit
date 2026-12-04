---
"@maniumek/suwfrontkit": patch
---

`History` paged by the app (it passes `page`, `total` or `hasNext`) keeps its page controls on the only page too, hidden but
holding their space, so the entries above do not jump when a second page appears. Given the whole list and none of these, it
still draws no controls while every entry fits on one page.

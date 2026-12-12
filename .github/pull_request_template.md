## Summary

<!-- What changed and why, in a sentence or two. The PR check fails while this is empty. -->

Closes #

## Before / After

<!--
Show every visible change. Drag a screenshot or a screen recording from your
computer into this editor (or paste it): drop the old look into the Before
column and the new look into the After column, one row per view.
For Iris, capture the cards you changed in a bb thread at desktop and phone width, in light and dark, and the site when `site/` changed.
-->

| Before | After |
| --- | --- |
|  |  |

- [ ] No visible change: this PR changes nothing people see in bb

## How it was tested

- [ ] `npm test`
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run check:drift -- --check-chunks`
- [ ] `npm run release:check` (with the eval gate) for shipped changes
- [ ] Tried in a real bb (a dev instance, not the bb you work in)
- bb version: <!-- bb --version -->

## Release impact

<!-- Does this change what the plugin ships: source, dist, assets, skills or the manifest? The owner releases every shipped change. -->

- [ ] Ships nothing (docs, tests, CI or scripts only)
- [ ] Ships a fix: patch release
- [ ] Ships a feature or raises the `engines` floor: minor release

## Checklist

- [ ] No secrets, tokens or private data in the code, screenshots or logs
- [ ] README, PLUGIN_OVERVIEW.md and the site updated if behavior changed
- [ ] Copy is US English, with no em dashes and no exclamation marks

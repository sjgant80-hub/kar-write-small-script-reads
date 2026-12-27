**Live: https://sjgant80-hub.github.io/kar-write-small-script-reads/**

# kar-write-small-script-reads

## What it is

Write a small script that reads a konomi build spec file and outputs a single‑file operator consulting outline following the 5‑phase structure. The result can be copied into a deck or audit document. First step: Start by cloning the konomi repository and locating an example build spec file. Why: It lets a consultant turn a technical spec into a ready‑to‑present consulting outline with minimal manual formatting.

The logic lives in `kernel.mjs`: pure functions, no network, no storage. The page (`index.html`) carries that same file, copied in byte for byte, so the page runs exactly the code the tests check. It works offline.

## Run the tests

```
node --test kernel.test.mjs
```

Node 18 or newer; nothing to install. The tests were also put through a mutation gate (the code broken on purpose, one point at a time) and caught every break before this was published.

## Limits

- This is the first, smallest working piece of the idea, not the whole of it.
- It was built by Kar unattended, at night; a person has not reviewed it.
- It keeps nothing: no account, no server, no storage. Close the page and the inputs are gone.
- Passing tests show the code does what its tests say, and no more.

Built by Kar for AI Native Solutions.

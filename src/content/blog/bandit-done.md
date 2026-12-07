---
title: 'Bandit, done'
description: "I finished OverTheWire's Bandit. What it made me practise."
# The time only orders this after the other entry from the same day.
pubDate: '2026-12-07T12:00:00Z'
---

I finished [Bandit](https://overthewire.org/wargames/bandit/), the Linux wargame from [OverTheWire](https://overthewire.org/). I was about halfway when I wrote the last entry.

Each level hides the password for the next one, and you get in over SSH to go find it. It starts with reading files that have awkward names and ends somewhere less polite.

What it made me practise:

- Finding files by size, owner and permissions
- Cutting text down with `grep`, `sort`, `uniq`, `strings` and `tr`
- Undoing encodings and layers of compression
- Talking to local services with `nc` and `openssl`
- Reading cron jobs and setuid binaries
- Getting out of shells that don't want to cooperate
- Digging through git history, branches and tags

The setuid and cron levels stayed with me. Something runs with more permission than you have, and the question is what you can talk it into doing.

The level that took me longest was 25 → 26, the one where the size of your terminal window turns out to matter.

No passwords here, at OverTheWire's request. Next is the rest of Module 1.

# Network Calculator

**Live at [indrajithbandara.is-a.dev/lab](https://indrajithbandara.is-a.dev/lab/)**

Five small tools for learning how IPv4 networks actually work, built by a
networking instructor in Sri Lanka who got tired of subnet calculators that
hand you an answer without showing you anything. It opens on a terminal —
type `$ subnet`, or just pick a tool from the list underneath — and each
tool gets its own page and its own colour, so there's one thing in front of
you at a time.

No build step, no dependencies, no tracking. Serve the folder and it runs.

## The tools

**Subnet calculator** (`subnet/`, green). Type any address and drag the
prefix, and a packet runs along the 32 bits to wherever you moved the line.
The bits are buttons, too: tap one and the address follows, which teaches
place value faster than any table I've put on a whiteboard. Only the answers
that actually changed flash, because watching which ones move — and which
ones sit still — is half the lesson. It also shows where your subnet sits
inside its parent block, names the address type properly (172.32.0.1 is
*not* private, and the tool says so), writes the Cisco interface, ACL and
DHCP config, and gives you a link that reopens on exactly that subnet.
`/31` follows RFC 3021, `/32` is a host route, and `/0` doesn't crash
anything.

**VLSM planner** (`vlsm/`, blue). Give it a block and the networks you need.
It carves largest-first and the blocks land in that order, so the animation
is the algorithm rather than decoration. Waste is reported per network, and
when a plan doesn't fit it tells you which network ran out of room and by
how much, instead of quietly overlapping something. Leftovers come back as
the largest clean blocks you could still hand out, not as "37 addresses".

**A packet's journey** (`packet/`, orange). A browser can't run a real
traceroute, so this doesn't pretend to — it's labelled a simulation. It
walks through what genuinely happens at each step, from the ARP request
nobody thinks about to the moment NAT rewrites your address and the reason
TTL counts down, for a website, a printer down the corridor, and a routing
loop.

**Ports worth knowing** (`ports/`, purple). Not all 65,535 ports; the ones
an exam asks about, plus the handful you'll meet in your first month of real
work, each with the sentence that makes the number stick. The list is in the
HTML, so it reads fine with JavaScript off. Binary, decimal and hex sit
underneath.

**Practice** (`practice/`, red). Subnetting becomes easy somewhere around
the fiftieth question, and there's no shortcut past doing them. Three
difficulties, an explanation after every answer, and a streak that lives
only on your own device. A right answer delivers the packet; a wrong one
expires its TTL part-way across and links you into the calculator with that
exact subnet loaded.

Explanations switch between **English and Sinhala** (සිංහල), because most of
the people I teach think in Sinhala first and meet these terms in English.
Dark mode is a terminal, scanlines and all; light mode is graph paper,
because that's what subnetting was done on long before it was done in a
browser. Text size, colour schemes, keyboard navigation (the arrow keys
walk the bits) and reduced motion all work — reduced motion stops the boot
typing, the flashes and the travelling packets, rather than merely slowing
them down.

## Running it locally

```bash
git clone https://github.com/indrajithbandara/network-calculator.git
cd network-calculator
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static server will do, and it's ready for GitHub Pages as it stands
(`.nojekyll` included, every path relative, so it works from a subfolder as
happily as from a domain root). Serving it is better than opening
`index.html` from disk, because the tools live in folders and browsers are
inconsistent about folder links under `file://`.

One honest difference from the live site: this copy has no service worker,
so it doesn't promise offline use on its own. If you fork it, that's the
piece you'd add yourself.

## Tests

```bash
node tests/lab-test.mjs
```

4,926 checks, no framework and nothing to install. All the arithmetic lives
in `assets/lab-core.js` with no DOM in it, which is what makes that
possible — and it's why the practice questions can never disagree with the
calculator, since both call the same functions. The tests pin the edge cases
first (`/0`, `/31`, `/32`, VLSM plans that don't fit, overlapping
allocations, leading zeros that some devices read as octal) and then sweep
the ordinary ones, including 900 generated practice questions.

## Layout

```
index.html          the launcher: terminal + list of tools
subnet/ vlsm/ packet/ ports/ practice/
                    one page per tool
assets/lab-core.js  the IPv4 mathematics, tested, no DOM
assets/lab.js       the interface; each tool wakes up only on its page
assets/lab.css      the design, in CSS variables throughout
assets/tokens.css   colours and type, shared with indrajithbandara.is-a.dev
tests/lab-test.mjs  node tests/lab-test.mjs
```

## Licence

I'd recommend MIT for a teaching tool like this — it lets other instructors
use and adapt it with attribution, which is the point of putting it here.
There's deliberately no licence file yet, though, because that choice is
mine to make properly rather than by default. Until one lands, please treat
the code as all rights reserved and just ask me if you'd like to use it.

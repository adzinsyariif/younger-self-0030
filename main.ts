import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Working notes — candidates I invented for this bounty, scored 1-5 against
// the judge brief in RULES.txt, in the judge's own order:
//   C1 told to a younger self (not a slogan for nobody)
//   C2 only this older self could say it (a life lived, not a motto)
//   C3 lands in one breath, real voice, no second sentence explaining
//   C4 a turn, image or small surprise that stays after one reading
//   C5 honest and specific enough to sting, hard-won/warm, not sentimental
//
// A. "Call Dad back that Tuesday — not because he'll die soon, but because
//     you'll rehearse that unanswered ring for thirty years."
//    C1 5, C2 4, C3 3, C4 4, C5 5 = 21. Specific, but the death hint is
//    doing work the image should do, and it explains itself (hurts C3).
// B. "You won't remember the exam you crammed for all night, but you'll
//     remember Mom leaving soup outside your door without knocking."
//    C1 4, C2 4, C3 4, C4 4, C5 4 = 20. Warm image, yet it drifts
//    sentimental (hurts C5) and the younger self is only implied (C1).
// C. "Keep the cheap notebook where you wrote bad poems — you'll trade
//     everything you own later for proof you once wanted something useless."
//    C1 4, C2 5, C3 3, C4 4, C5 3 = 19. Most personal object, but the
//    second half turns literary and abstract (hurts C3/C5).
// D. "Stop practicing your apology to Dad in the bathroom mirror; say it
//     badly at the kitchen table while he's still there to interrupt you."
//    C1 5, C2 5, C3 3, C4 5, C5 5 = 23. A concrete rehearsed behaviour,
//    a real place to move to, and "interrupt you" is the turn that stays.
// E. "That girl at the bus stop isn't waiting for a better version of you —
//     she's waiting for you to stop rehearsing and just say hello before
//     the bus comes."
//    C1 5, C2 4, C3 3, C4 4, C5 3 = 19. Direct, but it reads like dating
//    advice anyone could give (hurts C2).
// F. "You think you're saving money by skipping lunch with them; you're
//     actually spending the only years they all still lived on the same
//     street."
//    C1 5, C2 4, C3 5, C4 5, C5 4 = 23. Best breath and a clean
//    saving/spending turn, but "them" is unnamed, so a stranger could
//    wear it (hurts C2, the judge's second criterion).
//
// Pick: D. It ties F on total and beats it where the judge looks first
// after C1 — C2, a line only the older self who rehearsed that apology
// could send. Its weak point is C3: it is the longest-feeling of the two.
//
// Draft v0 (candidate D as first written):
//   "Stop practicing your apology to Dad in the bathroom mirror; say it
//    badly at the kitchen table while he's still there to interrupt you."
//
// Revision 1 — tied to C1/C2 (told to a younger self; only this older
// self could say it): v0 could be advice to anyone at any age, which is
// exactly the slogan risk C1 warns about. I anchor it to the actual
// younger self by adding "at seventeen", and I replace the formal
// "practicing your apology" with the plainer "rehearsing sorry", the
// words a real person mutters at a mirror (C3 real voice). The mirror
// and the kitchen table stay: that move from rehearsal to the real
// room is the lived detail C2 rewards.
// Draft v1:
//   "Stop rehearsing sorry in the bathroom mirror at seventeen — say it
//    badly to Dad at the kitchen table while he's still there to
//    interrupt you."
//
// Revision 2 — tied to C3 (one breath) and C4 (the turn stays last):
// in v1 "at seventeen" trails the mirror clause, so the line stumbles
// before its only pause, and "to Dad" sits mid-clause where it slows
// the run to the ending. I move the age to the front, so the younger
// self is addressed in the first two words (C1 as well), and I make
// Dad the subject of the closing clause — "while Dad's still there to
// interrupt you" — which is shorter, in a real spoken voice, and lets
// "interrupt you" land as the final beat with nothing after it to
// explain it away. "Still there" keeps the sting (C5) without naming
// death or turning sentimental.
// Final line (single sentence, 136 characters, inside the 1-200 gate):
const entry: string =
  "At seventeen, stop rehearsing sorry in the bathroom mirror — say it badly at the kitchen table while Dad's still there to interrupt you.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");

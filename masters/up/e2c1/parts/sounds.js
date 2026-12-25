  const SECS = { n1shower: 4.05, n1board: 2.12, n1late: 2.77, n1bedok: 3.08, n1bedfail: 2.85,
                 n1fallin: 1.8, n1lights: 2.04, n1wake: 1.72, n1hear: 4.44,
                 s1fallin: 3.16, s1late: 3.4, s1standby: 3.08, s1again: 1.96, s1lights: 2.27,
                 e1knock: 7.31, e1backbunk: 4.44,
                 /* v14.3: the two shouts on the run home (v9.3) were queued
                    and never entered here, so both booked the 2.5 s fallback —
                    and `k1hurry` is 2.72, so the second voice released the
                    window before the first had finished. */
                 b1hurry: 2.16, k1hurry: 2.72,
                 /* v9.5: the headcount and the toggle rope. The nine numbers are
                    short enough that a count-off paces itself off these rather
                    than off a gap typed in by hand (see `runCount`). */
                 e1count: 5.25, e1extra: 9.8, e1rope: 6.53, n1rope: 5.72, n1ghost: 3.16,
                 n1one: 0.99, c1two: 0.47, c1three: 0.55, c1four: 0.55, c1five: 0.52,
                 c1six: 0.68, c1seven: 0.55, c1eight: 0.65, c1nine: 0.63, c1ten: 2.83,

                 b1day: 3.08, b1sleep: 2.19, k1board: 3.0, k1three: 4.05 };


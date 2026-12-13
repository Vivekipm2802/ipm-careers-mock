// ============================================================
// Weekly DI — HARD bank (owner directive Dec 2026: "very difficult
// to very highly difficult set each week"). Takes over from the
// original 30-set bank (weeklyDIBank.js) from Monday 14 Dec 2026;
// WeeklyDI.js picks the set by weeks-since-start, so sets appended
// to the END of this list never change what earlier weeks showed.
//
// Set shape: { id, level: "Very hard" | "Extreme", title, minutes,
//   intro, table?: {head, rows}, notes?: [string], questions }
// Question: options { q, o: [4], a: index, e } or type-in
//   { q, type: "input", ans: "42", e }.
// Every answer below was solved by hand AND re-computed by a script
// (tournament set: exhaustive search over all 3^10 results confirms
// the clues allow exactly one outcome).
// ============================================================

const HARD_DI_SETS = [
  {
    id: "h1-store-gaps",
    level: "Very hard",
    title: "Five stores, missing quarters",
    minutes: 25,
    intro:
      "The table shows the quarterly sales (in ₹ lakh) of five stores, P, Q, R, S and T, in one year. Some figures are missing and are marked '?'. Row totals are given only for P, Q and S; the column totals at the bottom include all five stores. All values are whole numbers.",
    table: {
      head: ["Store", "Q1", "Q2", "Q3", "Q4", "Year total"],
      rows: [
        ["P", "42", "38", "?", "49", "180"],
        ["Q", "35", "?", "40", "41", "160"],
        ["R", "28", "33", "37", "?", "–"],
        ["S", "?", "46", "39", "45", "180"],
        ["T", "25", "?", "33", "?", "–"],
        ["All stores", "180", "190", "200", "214", "–"],
      ],
    },
    notes: ["Store T's sales rose by the same amount every quarter."],
    questions: [
      {
        q: "In how many quarters were store S's sales higher than store P's?",
        o: ["1", "2", "3", "4"],
        a: 1,
        e: "Fill the gaps first: P's Q3 = 180 − (42 + 38 + 49) = 51 and S's Q1 = 180 − (46 + 39 + 45) = 50. Then S vs P: Q1 50 > 42, Q2 46 > 38, Q3 39 < 51, Q4 45 < 49. So S was higher in 2 quarters.",
      },
      {
        q: "What were store R's sales (in ₹ lakh) in Q4?",
        type: "input",
        ans: "42",
        e: "Q's Q2 = 160 − (35 + 40 + 41) = 44. The Q2 column gives T's Q2 = 190 − (38 + 44 + 33 + 46) = 29. T rises by the same amount each quarter (25, 29, 33, …), so T's Q4 = 37. The Q4 column then gives R's Q4 = 214 − (49 + 41 + 45 + 37) = 42.",
      },
      {
        q: "Which store recorded the highest percentage growth in sales from Q1 to Q4?",
        o: ["P", "Q", "R", "T"],
        a: 2,
        e: "Growth from Q1 to Q4: P 42→49 (16.7%), Q 35→41 (17.1%), R 28→42 (50%), S 50→45 (fall of 10%), T 25→37 (48%). R is highest, just ahead of T.",
      },
      {
        q: "In which quarter did P and Q together account for the SMALLEST share of that quarter's total sales of all five stores?",
        o: ["Q1", "Q2", "Q3", "Q4"],
        a: 3,
        e: "P + Q in each quarter: Q1 77/180 = 42.8%, Q2 82/190 = 43.2%, Q3 91/200 = 45.5%, Q4 90/214 = 42.1%. The smallest share is Q4. (Q1 and Q4 are close, so you have to divide, not eyeball.)",
      },
      {
        q: "Suppose in the next quarter every store's sales change by the same percentage as its own change from Q3 to Q4. The total sales of the five stores in that quarter would be closest to:",
        o: ["₹227 lakh", "₹230 lakh", "₹233 lakh", "₹236 lakh"],
        a: 1,
        e: "Next = Q4 × (Q4/Q3) for each store: P 49 × 49/51 = 47.1, Q 41 × 41/40 = 42.0, R 42 × 42/37 = 47.7, S 45 × 45/39 = 51.9, T 37 × 37/33 = 41.5. Total ≈ 230.2, so about ₹230 lakh.",
      },
    ],
  },
  {
    id: "h2-round-robin",
    level: "Extreme",
    title: "Five-team league, hidden results",
    minutes: 30,
    intro:
      "Five teams, A, B, C, D and E, played a league in which every team played every other team exactly once. A win earned 3 points, a draw 1 point and a loss 0 points. The final points were: A 7, B 7, C 5, D 4, E 4. The following facts are also known.",
    notes: [
      "A lost exactly one match.",
      "B beat both D and E.",
      "D beat E.",
      "C did not lose to E.",
      "D did not lose to A.",
    ],
    questions: [
      {
        q: "Which team did A lose to?",
        o: ["B", "C", "D", "E"],
        a: 3,
        e: "Total points = 7 + 7 + 5 + 4 + 4 = 27. Ten matches give 30 points if none are drawn and each draw removes 1, so there were exactly 3 draws. A has 7 points from 4 matches with exactly one loss, so A won 2, drew 1, lost 1. A did not lose to D (given), so A drew or beat D. Working through B (beat D and E, 7 points means B also drew one and lost one), D (4 points with a win over E means D drew one more match and lost two) and E, the only consistent outcome is: A beat B and C, drew with D, and lost to E.",
      },
      {
        q: "What was the result of the match between C and D?",
        o: ["C won", "D won", "It was a draw", "Cannot be determined"],
        a: 0,
        e: "The full table is unique: A–B A, A–C A, A–D draw, A–E E, B–C draw, B–D B, B–E B, C–D C, C–E draw, D–E D. C's 5 points come from a win over D plus draws with B and E.",
      },
      {
        q: "How many teams did NOT lose to C?",
        o: ["1", "2", "3", "4"],
        a: 2,
        e: "C lost to A, drew with B, beat D and drew with E. The teams that did not lose to C are A, B and E: 3 teams.",
      },
      {
        q: "How many matches did D and E win in total?",
        type: "input",
        ans: "2",
        e: "D's only win was against E (4 points = 1 win + 1 draw, the draw being against A). E's only win was against A (4 points = 1 win + 1 draw, the draw being against C). Total wins = 2.",
      },
      {
        q: "If the rules were changed so that a win earned 2 points (draws and losses unchanged), which team(s) would finish with the most points?",
        o: ["A only", "B only", "A and B, tied", "A, B and C, tied"],
        a: 2,
        e: "With 2 points a win: A = 2 + 2 + 1 + 0 = 5, B = 0 + 1 + 2 + 2 = 5, C = 0 + 1 + 2 + 1 = 4, D = 1 + 0 + 0 + 2 = 3, E = 2 + 0 + 1 + 0 = 3. A and B tie on 5.",
      },
    ],
  },
  {
    id: "h3-division-shares",
    level: "Very hard",
    title: "Four divisions, shifting shares",
    minutes: 25,
    intro:
      "A company has four divisions, A, B, C and D. Its total revenue was ₹800 crore in 2023. Total revenue grew by 15% in 2024 and by 25% in 2025 (each over the previous year). The table shows each division's share of the company's total revenue in each year.",
    table: {
      head: ["Division", "2023 share", "2024 share", "2025 share"],
      rows: [
        ["A", "30%", "25%", "24%"],
        ["B", "25%", "30%", "28%"],
        ["C", "20%", "25%", "30%"],
        ["D", "25%", "20%", "18%"],
      ],
    },
    questions: [
      {
        q: "Which division(s) saw revenue fall in 2024 but then rise in 2025 to a level above 2023?",
        o: ["Both A and D", "A only", "D only", "Neither A nor D"],
        a: 0,
        e: "Totals: 2023 800, 2024 920, 2025 1150. A: 240 → 230 → 276 (fell, then above 240). D: 200 → 184 → 207 (fell, then above 200). B and C rose both years. So both A and D.",
      },
      {
        q: "By how many crore rupees did C's revenue in 2025 exceed B's revenue in 2024?",
        type: "input",
        ans: "69",
        e: "C in 2025 = 30% of 1150 = 345. B in 2024 = 30% of 920 = 276. Difference = 69.",
      },
      {
        q: "Which division had the highest percentage growth in revenue from 2023 to 2025?",
        o: ["A", "B", "C", "D"],
        a: 2,
        e: "A 240 → 276 (15%), B 200 → 322 (61%), C 160 → 345 (115.6%), D 200 → 207 (3.5%). C is highest.",
      },
      {
        q: "In 2025 the profit margins (profit as % of revenue) of A, B, C and D were 20%, 10%, 8% and 25% respectively. Approximately what percentage of the company's 2025 profit came from A and D together?",
        o: ["61%", "64%", "67%", "70%"],
        a: 1,
        e: "2025 revenues: A 276, B 322, C 345, D 207. Profits: A 55.2, B 32.2, C 27.6, D 51.75, total 166.75. A + D = 106.95, which is 64.1% of the total.",
      },
      {
        q: "In 2026 total revenue grows by 20%. C's share rises by 6 percentage points, B's share stays the same, and A and D share the rest. Compared with 2025, the combined revenue of A and D:",
        o: ["rises by about ₹14 crore", "falls by about ₹14 crore", "stays the same", "rises by about ₹41 crore"],
        a: 0,
        e: "2026 total = 1150 × 1.2 = 1380. C = 36%, B = 28%, so A + D = 36% of 1380 = 496.8. In 2025, A + D = 276 + 207 = 483. Change = +13.8, about ₹14 crore more. The share fell (42% → 36%) but the bigger total more than makes up for it.",
      },
    ],
  },
  {
    id: "h4-three-clubs",
    level: "Extreme",
    title: "Three clubs, overlapping members",
    minutes: 25,
    intro:
      "A school has 200 students, and every student belongs to at least one of three clubs: Debate, Music and Sports. Debate has 110 members, Music 90 and Sports 100. Exactly 60 students belong to exactly two of the clubs.",
    notes: [
      "Q1 and Q2 use only the facts above.",
      "For Q3 to Q5 you are also told: 25 students are in Debate and Music but not Sports, and 15 are in Music and Sports but not Debate.",
    ],
    questions: [
      {
        q: "How many students belong to all three clubs?",
        type: "input",
        ans: "20",
        e: "Let x = exactly one club, y = exactly two (60), z = all three. x + y + z = 200 and x + 2y + 3z = 110 + 90 + 100 = 300. Subtracting: y + 2z = 100, so 60 + 2z = 100 and z = 20 (and x = 120).",
      },
      {
        q: "Using only the facts in the main paragraph, what is the MAXIMUM possible number of students who are in Debate only?",
        type: "input",
        ans: "90",
        e: "Debate only = 110 − 20 − (Debate∩Music only) − (Debate∩Sports only). To maximise it, put all 60 'exactly two' students in Music∩Sports. Then Music only = 90 − 20 − 60 = 10 and Sports only = 100 − 20 − 60 = 20, both valid, and Debate only = 110 − 20 = 90.",
      },
      {
        q: "How many students are in Music only?",
        o: ["25", "30", "35", "40"],
        a: 1,
        e: "Debate∩Sports only = 60 − 25 − 15 = 20. Music only = 90 − 25 − 15 − 20 = 30.",
      },
      {
        q: "Which club has the largest number of members who belong to no other club?",
        o: ["Debate", "Music", "Sports", "Debate and Sports, tied"],
        a: 3,
        e: "Debate only = 110 − 25 − 20 − 20 = 45; Music only = 30; Sports only = 100 − 15 − 20 − 20 = 45. Debate and Sports tie at 45.",
      },
      {
        q: "What percentage of Sports members belong to at least one other club?",
        o: ["40%", "45%", "50%", "55%"],
        a: 3,
        e: "Sports only = 45, so 100 − 45 = 55 Sports members are in another club as well: 55%.",
      },
    ],
  },
  {
    id: "h5-lecture-week",
    level: "Extreme",
    title: "Seven lectures, seven days",
    minutes: 25,
    intro:
      "Seven guest lectures, P, Q, R, S, T, U and V, are scheduled one per day from Monday to Sunday of the same week. The following conditions apply.",
    notes: [
      "P is held on a weekday (Monday to Friday), and Q is held on the very next day.",
      "R is held on Wednesday.",
      "S is held before T, with exactly two lectures between them.",
      "U is held on the weekend (Saturday or Sunday).",
      "V is not held on a day next to R's day.",
      "T is held after R.",
    ],
    questions: [
      {
        q: "Which lecture is held on Friday?",
        o: ["S", "U", "V", "T"],
        a: 2,
        e: "R is Wednesday and T comes after R with S exactly three days before T, so (S, T) is (Mon, Thu), (Tue, Fri) or (Thu, Sun). (Mon, Thu) fails: P–Q would have to be Fri–Sat, U would be Sunday and V would be left with Tuesday, next to R. (Tue, Fri) fails: no two consecutive free days remain for P–Q with P on a weekday. So S is Thursday and T Sunday, U must be Saturday, P–Q is Monday–Tuesday and V takes Friday. Full week: Mon P, Tue Q, Wed R, Thu S, Fri V, Sat U, Sun T. Friday is V.",
      },
      {
        q: "How many lectures are held between Q and U?",
        o: ["2", "3", "4", "5"],
        a: 1,
        e: "Q is Tuesday and U is Saturday. Between them: Wednesday (R), Thursday (S) and Friday (V), so 3 lectures.",
      },
      {
        q: "Taking Monday as day 1, on which day number is U held?",
        type: "input",
        ans: "6",
        e: "The schedule is Mon P, Tue Q, Wed R, Thu S, Fri V, Sat U, Sun T. Saturday is day 6.",
      },
      {
        q: "If the condition 'V is not held on a day next to R's day' were removed, how many different schedules would satisfy all the remaining conditions?",
        o: ["1", "2", "3", "4"],
        a: 1,
        e: "Without that condition, a second schedule also works: Mon S, Tue V, Wed R, Thu T, Fri P, Sat Q, Sun U (S and T have Tuesday and Wednesday between them, T is after R, U is on the weekend, P–Q is Fri–Sat with P on a weekday). Together with the original Mon P … Sun T, that makes exactly 2. An exhaustive check of all 5,040 orders confirms there are no others.",
      },
      {
        q: "Which of the following must be FALSE?",
        o: ["S is held the day after R.", "T is the last lecture of the week.", "P and U are four days apart.", "Q is held immediately after P."],
        a: 2,
        e: "In the only valid schedule P is Monday and U is Saturday, which are five days apart, so 'four days apart' is false. S is Thursday (the day after R), T is Sunday (last), and Q follows P.",
      },
    ],
  },
  {
    id: "h6-hiring-funnel",
    level: "Very hard",
    title: "Hiring funnel across five cities",
    minutes: 25,
    intro:
      "A company recruited graduates in five cities. The table shows the number of applicants in each city, the percentage of applicants who were shortlisted, the percentage of shortlisted candidates who were selected, and the percentage of selected candidates who finally joined. All resulting numbers of people are whole numbers.",
    table: {
      head: ["City", "Applicants", "Shortlisted (% of applicants)", "Selected (% of shortlisted)", "Joined (% of selected)"],
      rows: [
        ["A", "1,200", "25%", "20%", "80%"],
        ["B", "900", "30%", "40%", "75%"],
        ["C", "1,500", "20%", "30%", "70%"],
        ["D", "600", "40%", "15%", "75%"],
        ["E", "800", "35%", "25%", "90%"],
      ],
    },
    questions: [
      {
        q: "Which city produced the largest number of candidates who joined?",
        o: ["A", "B", "C", "E"],
        a: 1,
        e: "Joined = applicants × the three percentages. A: 1200 → 300 → 60 → 48. B: 900 → 270 → 108 → 81. C: 1500 → 300 → 90 → 63. D: 600 → 240 → 36 → 27. E: 800 → 280 → 70 → 63. B is highest with 81.",
      },
      {
        q: "How many candidates joined in all five cities taken together?",
        type: "input",
        ans: "282",
        e: "48 + 81 + 63 + 27 + 63 = 282.",
      },
      {
        q: "In which city was the overall selection rate (selected as a percentage of applicants) the highest?",
        o: ["A", "C", "D", "B"],
        a: 3,
        e: "Selected ÷ applicants: A 60/1200 = 5%, B 108/900 = 12%, C 90/1500 = 6%, D 36/600 = 6%, E 70/800 = 8.75%. B is highest.",
      },
      {
        q: "In how many cities did the number who joined exceed 20% of the number shortlisted?",
        o: ["1", "2", "3", "4"],
        a: 2,
        e: "Joined ÷ shortlisted: A 48/300 = 16%, B 81/270 = 30%, C 63/300 = 21%, D 27/240 = 11.25%, E 63/280 = 22.5%. B, C and E exceed 20%: 3 cities.",
      },
      {
        q: "Next year applicants rise by 20% in every city and all percentages stay the same, except that D's shortlisting rate rises to 50%. How many MORE candidates will be selected in D than this year?",
        o: ["12", "16", "18", "24"],
        a: 2,
        e: "Next year D: 600 × 1.2 = 720 applicants, 50% shortlisted = 360, 15% selected = 54. This year 36 were selected, so 18 more.",
      },
    ],
  },
  {
    id: "h7-three-funds",
    level: "Extreme",
    title: "Three funds, three years",
    minutes: 25,
    intro:
      "On 1 January 2022 an investor put ₹1,00,000 into each of three funds, X, Y and Z. The table shows each fund's return in each calendar year. Returns compound: each year's return applies to the value at the start of that year. There are no fees, taxes or further deposits.",
    table: {
      head: ["Fund", "2022", "2023", "2024"],
      rows: [
        ["X", "+20%", "−10%", "+15%"],
        ["Y", "+10%", "+10%", "+10%"],
        ["Z", "−20%", "+30%", "+25%"],
      ],
    },
    questions: [
      {
        q: "Which fund was worth the LEAST at the end of 2023?",
        o: ["X", "Y", "Z", "X and Z were equal"],
        a: 2,
        e: "End of 2023: X = 1,00,000 × 1.2 × 0.9 = 1,08,000; Y = 1,00,000 × 1.1 × 1.1 = 1,21,000; Z = 1,00,000 × 0.8 × 1.3 = 1,04,000. Z is lowest.",
      },
      {
        q: "By how many rupees did Y's value exceed X's value at the end of 2024?",
        type: "input",
        ans: "8900",
        e: "End of 2024: X = 1,08,000 × 1.15 = 1,24,200; Y = 1,21,000 × 1.1 = 1,33,100. Difference = 8,900.",
      },
      {
        q: "Which fund had the highest SIMPLE AVERAGE of its three annual returns, and is it also the fund with the highest value at the end of 2024?",
        o: [
          "Y; yes, Y also ends highest",
          "Z; no, Y ends highest",
          "Z; yes, Z also ends highest",
          "X; no, Y ends highest",
        ],
        a: 1,
        e: "Averages: X (20 − 10 + 15)/3 = 8.3%, Y 10%, Z (−20 + 30 + 25)/3 = 11.7%, so Z has the highest average. But end values are X 1,24,200, Y 1,33,100, Z 1,00,000 × 0.8 × 1.3 × 1.25 = 1,30,000, so Y ends highest. A loss early on hurts compounding more than the average shows.",
      },
      {
        q: "Suppose the investor had moved all of X's money into Z at the end of 2022, at no cost. What would that money have been worth at the end of 2024?",
        o: ["₹1,86,000", "₹1,90,500", "₹1,95,000", "₹1,99,500"],
        a: 2,
        e: "X at the end of 2022 = 1,20,000. In Z it grows by 30% in 2023 to 1,56,000 and by 25% in 2024 to 1,95,000.",
      },
      {
        q: "What single constant annual return, earned for all three years, would have taken ₹1,00,000 to Z's value at the end of 2024? (Choose the closest.)",
        o: ["7.8%", "9.1%", "10.0%", "11.7%"],
        a: 1,
        e: "Z ends at 1,30,000, so (1 + r)³ = 1.30. Since 1.09³ ≈ 1.295 and 1.092³ ≈ 1.302, r ≈ 9.1%. Note it is well below Z's simple average of 11.7%.",
      },
    ],
  },
  {
    id: "h8-bank-ledger",
    level: "Very hard",
    title: "Six weeks of a bank ledger",
    minutes: 25,
    intro:
      "An account had an opening balance of ₹50,000 at the start of week 1. The table shows the total deposits, total withdrawals and the closing balance for each of six weeks, but some figures are missing. Each week's closing balance = previous closing balance + deposits − withdrawals.",
    table: {
      head: ["Week", "Deposits (₹)", "Withdrawals (₹)", "Closing balance (₹)"],
      rows: [
        ["1", "12,000", "8,000", "54,000"],
        ["2", "?", "15,000", "?"],
        ["3", "9,000", "?", "50,000"],
        ["4", "12,000", "7,000", "?"],
        ["5", "3,000", "10,000", "?"],
        ["6", "?", "?", "56,000"],
      ],
    },
    notes: [
      "Deposits in week 4 were twice the deposits in week 2.",
      "Withdrawals in week 6 equalled the withdrawals of week 1 and week 3 put together.",
    ],
    questions: [
      {
        q: "What were the total withdrawals (in ₹) in week 3?",
        type: "input",
        ans: "4000",
        e: "Week 2 deposits = 12,000 ÷ 2 = 6,000, so week 2 closing = 54,000 + 6,000 − 15,000 = 45,000. Week 3: 45,000 + 9,000 − W = 50,000, so W = 4,000.",
      },
      {
        q: "In which week was the closing balance the lowest?",
        o: ["Week 1", "Week 2", "Week 3", "Week 5"],
        a: 1,
        e: "Closing balances: 54,000; 45,000; 50,000; 55,000 (= 50,000 + 12,000 − 7,000); 48,000 (= 55,000 + 3,000 − 10,000); 56,000. Week 2 is lowest.",
      },
      {
        q: "What were the deposits in week 6?",
        o: ["₹16,000", "₹18,000", "₹20,000", "₹22,000"],
        a: 2,
        e: "Week 6 withdrawals = 8,000 + 4,000 = 12,000. Week 5 closing = 48,000, so 48,000 + D − 12,000 = 56,000 and D = 20,000.",
      },
      {
        q: "In how many of the six weeks did withdrawals exceed deposits?",
        o: ["1", "2", "3", "4"],
        a: 1,
        e: "Deposits vs withdrawals: week 1 12k vs 8k, week 2 6k vs 15k (withdrawals higher), week 3 9k vs 4k, week 4 12k vs 7k, week 5 3k vs 10k (withdrawals higher), week 6 20k vs 12k. So 2 weeks.",
      },
      {
        q: "Suppose the bank had also credited interest of 1% of the closing balance at the end of each of weeks 1 to 5, so that the interest became part of the balance from the next week on. Week 6's closing balance would then have been closest to:",
        o: ["₹57,600", "₹58,000", "₹58,600", "₹59,200"],
        a: 2,
        e: "Work week by week with interest: W1 54,000 → 54,540; W2 54,540 + 6,000 − 15,000 = 45,540 → 45,995.4; W3 + 9,000 − 4,000 = 50,995.4 → 51,505.4; W4 + 12,000 − 7,000 = 56,505.4 → 57,070.4; W5 + 3,000 − 10,000 = 50,070.4 → 50,571.1; W6 + 20,000 − 12,000 = 58,571.1. Closest is ₹58,600.",
      },
    ],
  },
];

export default HARD_DI_SETS;

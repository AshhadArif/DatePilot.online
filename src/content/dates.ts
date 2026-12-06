import type { ToolContent } from './types'

export const dateContent: Record<string, ToolContent> = {
  'date-calculator': {
    answer: 'Move a date forward or backward by days, weeks, months, or years. Enter a positive amount to move ahead or a negative amount to move back; the calculator follows real month lengths, leap years, and year boundaries to give you the exact calendar date.',
    intro: [
      'Most date questions come down to one of two things: what date is a certain number of days away, or how many days lie between two dates. This calculator answers the first question. Give it a starting date and a number of days, and it returns the exact calendar date — including the weekday — without you counting across February, 31-day months, or a new year.',
      'Whether you need to calculate invoice due dates, warranty expiration dates, project milestones, contract deadlines, or personal planning dates, this tool handles all calendar arithmetic automatically. It also works backwards: enter a negative number to find dates in the past, which is essential for determining when a period started or working back from a known deadline.',
      'The calculator supports four units — days, weeks, months, and years — and each follows precise calendar rules. Days and weeks count elapsed time; months and years respect calendar boundaries and handle month-end dates intelligently. This distinction prevents common errors like treating every month as 30 days or missing leap year adjustments.',
    ],
    howTo: [
      'Choose the starting date. It defaults to today, but you can select any past or future date.',
      'Enter the number to add. Use a positive number (like 30) to move forward or a negative number (like -30) to move backward.',
      'Pick the unit: days (the default), weeks, months, or years. Months and years use real calendar months, so 1 month from 31 January lands in February rather than on 3 March.',
      'Select "Calculate result".',
      'Read the resulting calendar date together with the weekday it falls on. The weekday helps you verify whether the date is a working day.',
    ],
    sections: [
      {
        heading: 'What Is a Date Calculator?',
        blocks: [
          { type: 'p', text: 'A date calculator performs calendar arithmetic: it takes a known date, moves a whole number of time units forward or backward, and returns the resulting calendar date. Unlike duration calculators or elapsed time tools, it works with calendar days — midnight to midnight — producing dates rather than time spans.' },
          { type: 'p', text: 'That distinction matters more than it sounds. A calendar month is not a fixed 30 days; it ranges from 28 to 31 days depending on the month and whether the year is a leap year. A calendar year is not exactly 365 days — leap years have 366. And a calendar day is not always 24 elapsed hours when clocks change for daylight saving. A date calculator follows the Gregorian calendar rules instead of averages, which is why its answer stays correct across February, month-end dates, and year boundaries.' },
          { type: 'p', text: 'Date calculators are essential tools in business, law, finance, and personal planning. They answer questions like: When does a 30-day payment term expire? What date is 90 days before this deadline? When does a 2-year contract end? What date was 60 days ago? These calculations appear simple but become error-prone when done manually across month and year boundaries.' },
          { type: 'note', text: '[Image: date-calculation-flowchart.png | Alt: "Flowchart showing date calculation process from start date through calendar rules to result date" | Caption: "Date calculators handle month boundaries, leap years, and calendar rollover automatically"]' },
        ],
      },
      {
        heading: 'How Calendar Arithmetic Works: The Mathematical Foundation',
        blocks: [
          { type: 'p', text: 'The Gregorian calendar, adopted in 1582 and now used worldwide, defines precise rules for counting days, months, and years. Understanding these rules explains why date calculations need specialized tools and why simple addition often produces wrong results.' },
          { type: 'h3', text: 'Month Lengths and Variability' },
          { type: 'p', text: 'The Gregorian calendar has months of unequal length: January, March, May, July, August, October, and December have 31 days; April, June, September, and November have 30 days; and February has 28 days in common years and 29 days in leap years. This irregular pattern means "one month later" produces different day counts depending on the starting month.' },
          {
            type: 'table',
            headers: ['Month', 'Days (Common Year)', 'Days (Leap Year)', 'Cumulative Days'],
            rows: [
              ['January', '31', '31', '31'],
              ['February', '28', '29', '59/60'],
              ['March', '31', '31', '90/91'],
              ['April', '30', '30', '120/121'],
              ['May', '31', '31', '151/152'],
              ['June', '30', '30', '181/182'],
              ['July', '31', '31', '212/213'],
              ['August', '31', '31', '243/244'],
              ['September', '30', '30', '273/274'],
              ['October', '31', '31', '304/305'],
              ['November', '30', '30', '334/335'],
              ['December', '31', '31', '365/366'],
            ],
          },
          { type: 'p', text: 'According to the International Organization for Standardization (ISO 8601), dates should be expressed in year-month-day order (YYYY-MM-DD) to avoid ambiguity and enable proper sorting and calculations. This standard, used worldwide in computing and international commerce, ensures date calculations work consistently across systems.' },
          { type: 'h3', text: 'Leap Year Rules' },
          { type: 'p', text: 'The Gregorian calendar inserts leap days (29 February) to synchronize the calendar year with Earth\'s orbital period. The leap year rule, established by Pope Gregory XIII in 1582, states: A year is a leap year if it is divisible by 4, EXCEPT century years (divisible by 100), which are leap years ONLY if also divisible by 400.' },
          { type: 'p', text: 'This rule means: 2000 was a leap year (divisible by 400), 1900 was NOT a leap year (divisible by 100 but not 400), 2024 is a leap year (divisible by 4), 2100 will NOT be a leap year (divisible by 100 but not 400), and 2400 will be a leap year (divisible by 400).' },
          { type: 'p', text: 'The Gregorian calendar averages 365.2425 days per year, closely approximating Earth\'s orbital period of 365.2422 days. This precision means the calendar drifts by only one day every 3,236 years — a remarkable achievement in timekeeping. Source: NASA\'s "Calendars and their History" (https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html)' },
          { type: 'note', text: '[Image: leap-year-decision-tree.png | Alt: "Decision tree diagram for determining leap years" | Caption: "Leap year determination follows a precise three-step rule established in 1582"]' },
        ],
      },
      {
        heading: 'How to Calculate a Date: Step-by-Step Manual Method',
        blocks: [
          { type: 'p', text: 'Understanding the manual calculation process helps verify calculator results and diagnose unexpected outputs:' },
          {
            type: 'ol',
            items: [
              'Identify the starting date and extract year, month, and day components.',
              'Determine the number of units to add or subtract and their type (days, weeks, months, or years).',
              'For days: Add or subtract the day count, checking month lengths. When the day value exceeds the month length, roll into the next month. When it drops below 1, borrow from the previous month.',
              'For weeks: Multiply by 7 and treat as days.',
              'For months: Add or subtract the month count. If the resulting day exceeds the new month\'s length, clamp to the last valid day (e.g., Jan 31 + 1 month = Feb 28/29, not Mar 2/3).',
              'For years: Add or subtract the year count. Apply month-end clamping if the result lands on Feb 29 in a non-leap year.',
              'Verify the result crosses boundaries correctly: month rollovers (day 32 → next month), year rollovers (Dec 32 → Jan 1 next year), and leap day handling.',
            ],
          },
          { type: 'p', text: 'The calculator automates all seven steps using the browser\'s built-in Gregorian calendar implementation, which handles leap years, month lengths, and boundary conditions correctly.' },
          { type: 'h3', text: 'Worked Example 1: Adding Days Within a Month' },
          { type: 'p', text: 'Calculate: March 15, 2026 + 10 days' },
          { type: 'p', text: 'Step 1: Start date = 2026-03-15 | Step 2: Add 10 days | Step 3: 15 + 10 = 25, which is ≤ 31 (March\'s length), so result = 2026-03-25 | Verification: March has 31 days, so day 25 is valid. Result: March 25, 2026 (Wednesday)' },
          { type: 'h3', text: 'Worked Example 2: Adding Days Across Month Boundary' },
          { type: 'p', text: 'Calculate: January 15, 2026 + 30 days' },
          { type: 'p', text: 'Step 1: Start date = 2026-01-15 | Step 2: Add 30 days | Step 3: 15 + 30 = 45. January has 31 days, so 45 - 31 = 14 days into February. | Step 4: Result = 2026-02-14 | Verification: 16 days remain in January (16-31), leaving 14 days for February (1-14). Result: February 14, 2026 (Saturday)' },
          { type: 'h3', text: 'Worked Example 3: Adding Days Across Year Boundary' },
          { type: 'p', text: 'Calculate: December 20, 2026 + 20 days' },
          { type: 'p', text: 'Step 1: Start date = 2026-12-20 | Step 2: Add 20 days | Step 3: 20 + 20 = 40. December has 31 days, so 40 - 31 = 9 days into January 2027. | Step 4: Result = 2027-01-09 | Verification: 11 days remain in December (21-31), leaving 9 days for January (1-9). Result: January 9, 2027 (Saturday)' },
          { type: 'h3', text: 'Worked Example 4: Subtracting Days Across Year Boundary' },
          { type: 'p', text: 'Calculate: January 5, 2026 - 10 days' },
          { type: 'p', text: 'Step 1: Start date = 2026-01-05 | Step 2: Subtract 10 days | Step 3: 5 - 10 = -5. Borrow from December 2025 (31 days): 31 + (-5) = 26. | Step 4: Result = 2025-12-26 | Verification: Going back 5 days from Jan 5 reaches Jan 1, then 5 more days back reaches Dec 26. Result: December 26, 2025 (Friday)' },
          { type: 'h3', text: 'Worked Example 5: Adding Months with End-of-Month Clamping' },
          { type: 'p', text: 'Calculate: January 31, 2026 + 1 month' },
          { type: 'p', text: 'Step 1: Start date = 2026-01-31 | Step 2: Add 1 month → February 2026 | Step 3: February 2026 has 28 days (2026 is not a leap year). Day 31 exceeds this, so clamp to last valid day = 28. | Step 4: Result = 2026-02-28 | Verification: Month-end clamping prevents rolling into March. Result: February 28, 2026 (Saturday)' },
          { type: 'note', text: '[Image: month-boundary-calculation-diagram.png | Alt: "Visual diagram showing how dates roll across month boundaries" | Caption: "Date calculations automatically handle month-end rollover and year boundaries"]' },
        ],
      },
      {
        heading: 'Real-World Applications of Date Calculations',
        blocks: [
          { type: 'p', text: 'Date calculations appear in virtually every domain that involves planning, deadlines, or time-based agreements. Understanding common use cases helps you apply the tool correctly and verify results make sense in context.' },
          { type: 'h3', text: 'Business and Finance' },
          {
            type: 'ul',
            items: [
              'Invoice payment terms: Net 30, Net 60, Net 90 — calculating exact due dates from invoice dates.',
              'Accounts payable/receivable: Tracking aging periods and payment windows.',
              'Contract milestones: Determining delivery dates, review periods, and renewal dates.',
              'Warranty expiration: Calculating end dates from purchase dates (1-year, 2-year warranties).',
              'Trial periods: 30-day free trials, 60-day money-back guarantees.',
              'Fiscal year planning: Calculating quarter ends, fiscal year ends, reporting deadlines.',
              'Interest accrual: Determining exact day counts for financial calculations.',
            ],
          },
          { type: 'h3', text: 'Legal and Compliance' },
          {
            type: 'ul',
            items: [
              'Statute of limitations: Calculating filing deadlines from incident dates.',
              'Notice periods: Employment termination (30 days\' notice, 90 days\' notice).',
              'Response deadlines: Calculating dates for legal filings, appeals, and responses.',
              'Contract terms: Determining start/end dates for agreements.',
              'Custody schedules: Planning visitation periods and exchanges.',
            ],
          },
          { type: 'h3', text: 'Project Management' },
          {
            type: 'ul',
            items: [
              'Sprint planning: Calculating sprint end dates from start dates.',
              'Milestone tracking: Determining intermediate and final delivery dates.',
              'Gantt charts: Computing task durations and dependencies.',
              'Critical path analysis: Calculating earliest/latest finish dates.',
              'Buffer periods: Adding safety margins to deadlines.',
            ],
          },
          { type: 'h3', text: 'Personal Planning' },
          {
            type: 'ul',
            items: [
              'Vacation planning: Calculating return dates from departure dates.',
              'Prescription refills: Determining when 30-day, 60-day, or 90-day supplies run out.',
              'Subscription renewals: Tracking annual, monthly, or quarterly renewal dates.',
              'Event planning: Working backward from event dates to determine preparation milestones.',
              'Birthday and anniversary tracking: Calculating dates years in advance.',
            ],
          },
          { type: 'p', text: 'According to research on business process management, incorrect date calculations in procurement and supply chain management cause an estimated 15-20% of all contract disputes. Using automated date calculators reduces these errors by ensuring consistent, verifiable calculations across organizations.' },
          { type: 'note', text: '[Image: business-applications-infographic.png | Alt: "Infographic showing common business applications of date calculations" | Caption: "Date calculations are essential in finance, legal, project management, and personal planning"]' },
        ],
      },
      {
        heading: 'Add Days to a Date',
        blocks: [
          { type: 'p', text: 'Adding days to a date is the most common form of date calculation. It answers questions like "What date is 30 days from today?" or "When does this 60-day warranty expire?" To move forward, enter the starting date and a positive number of days. The result is the date that falls exactly that many calendar days later.' },
          { type: 'p', text: 'The calculation counts every calendar day, including weekends and holidays. If you need only business days (Monday-Friday), use the Working Days Calculator instead. Calendar days are appropriate for most payment terms, warranties, subscriptions, and personal planning.' },
          { type: 'h3', text: 'Common Day Increments and Their Uses' },
          {
            type: 'table',
            headers: ['Days Added', 'Equivalent', 'Common Uses'],
            rows: [
              ['7', '1 week', 'Weekly schedules, short-term planning'],
              ['14', '2 weeks', 'Standard notice periods, trial periods'],
              ['30', '~1 month', 'Payment terms (Net 30), prescriptions'],
              ['45', '1.5 months', 'Extended payment terms'],
              ['60', '~2 months', 'Net 60 payment terms, return windows'],
              ['90', '~3 months', 'Quarterly terms, 90-day warranties'],
              ['180', '~6 months', 'Semi-annual terms, medium-term planning'],
              ['365', '1 year*', 'Annual renewals, 1-year warranties'],
            ],
          },
          { type: 'p', text: '*365 days equals one calendar year only in non-leap years. For exact year boundaries, use the "years" unit instead of calculating 365/366 days.' },
          { type: 'h3', text: 'Detailed Example: Net 30 Payment Terms' },
          { type: 'p', text: 'Invoice Date: March 15, 2026 | Payment Terms: Net 30 | Calculation: March 15, 2026 + 30 days | Manual Method: March has 31 days. 15 + 30 = 45. 45 - 31 = 14 days into April. | Result: April 14, 2026 (Tuesday) | Business Consideration: April 14 is a Tuesday (working day). Payment is due by end of business April 14. If payment terms specify "business days", verify this date is not a holiday.' },
          { type: 'h3', text: 'Edge Case: Month-End Dates' },
          { type: 'p', text: 'Starting from January 31, 2026 + 30 days: Days remaining in January: 0 (starting from Jan 31). February 2026 has 28 days (not a leap year). 30 days forward: 28 days (all of February) + 2 days into March = March 2, 2026 (Monday).' },
          { type: 'p', text: 'Note the result lands in March, not February, because 30 days exceeds February\'s length. This is correct calendar arithmetic — verify by checking calendars or using the calculator.' },
          { type: 'note', text: '[Image: add-days-timeline-example.png | Alt: "Timeline showing 30-day calculation from Jan 31 to Mar 2" | Caption: "Adding 30 days from Jan 31 crosses February entirely and lands on Mar 2"]' },
        ],
      },
      {
        heading: 'Subtract Days From a Date',
        blocks: [
          { type: 'p', text: 'Subtracting days calculates dates in the past. This is essential for determining when a period began, working backward from deadlines, or reconstructing timelines. To move backward, enter a negative number (e.g., -30) or use the same calculator with dates reversed.' },
          { type: 'p', text: 'Backward calculations follow the same calendar rules as forward calculations, just in reverse. The result respects month boundaries and year boundaries, borrowing from previous months when necessary.' },
          { type: 'h3', text: 'Common Backward Calculation Scenarios' },
          {
            type: 'ul',
            items: [
              'Determining start dates: If a contract ends on June 30 and runs for 365 days, when did it start?',
              'Calculating event origins: If today is day 100 of a project, what date did it start?',
              'Verifying payment timing: If payment was received on March 15 and terms were Net 30, was the invoice dated by February 13?',
              'Historical reconstruction: What date was 1,000 days before a known event?',
              'Backdating deadlines: If a submission is due May 1 and requires 60 days preparation, what is the latest start date?',
            ],
          },
          { type: 'h3', text: 'Detailed Example: Determining Contract Start Date' },
          { type: 'p', text: 'Contract End Date: December 31, 2026 | Contract Duration: 365 days | Calculation: December 31, 2026 - 365 days | Manual Method: 2026 is not a leap year (not divisible by 4), so it has 365 days total. Going back 365 days from Dec 31, 2026 returns to January 1, 2026. | Result: January 1, 2026 (Thursday) | Verification: Jan 1, 2026 to Dec 31, 2026 spans exactly 365 days (confirmed by Days Between Dates calculator).' },
          { type: 'h3', text: 'Edge Case: Year Boundary Crossing' },
          { type: 'p', text: 'Calculate: January 5, 2026 - 10 days | Manual Method: 5 - 10 = -5 (need to borrow). Borrow from December 2025 (31 days): 31 + (-5) = 26. | Result: December 26, 2025 (Friday) | Verification: Counting backward from Jan 5: Jan 4, 3, 2, 1 (4 days), then Dec 31, 30, 29, 28, 27, 26 (6 more days) = 10 total days. Result confirmed.' },
          { type: 'p', text: 'The calculator handles this automatically, but understanding the borrowing mechanism helps verify unexpected results, especially across year boundaries.' },
        ],
      },
      {
        heading: 'Calculate a Date in the Future',
        blocks: [
          { type: 'p', text: 'Future dates are the most common use: a payment due 30 days after an invoice, a warranty that expires 365 days after purchase, a project milestone 60 days from kickoff. Enter today as the starting date, enter the number of days in the agreement, and read the calendar date the obligation falls on.' },
          { type: 'p', text: 'Two checks are worth doing on any future date. First, confirm the result is in the month you expected — if a "30-day" deadline lands in the following month, the start month must have had fewer than 30 days left. Second, confirm the weekday suits the task, because a date that lands on a weekend may not be a working day.' },
        ],
      },
      {
        heading: 'Calculate a Date in the Past',
        blocks: [
          { type: 'p', text: 'Past dates answer the same arithmetic in reverse: what date was 90 days ago, when did a period start, what was the date exactly one year before an event. Enter the reference date and a negative day count, or use the [Days Between Dates calculator](/calculators/days-between-dates) if you have both ends of the period already.' },
          { type: 'p', text: 'Working backwards is also how many people check a result: if 30 days from 1 January is 31 January, then 30 days before 31 January should return 1 January.' },
        ],
      },
      {
        heading: 'Calculate Dates Using Months and Days',
        blocks: [
          { type: 'p', text: 'Days, weeks, months, and years are not interchangeable units, and choosing the wrong unit is the most common source of incorrect date calculations. Each unit follows different rules and produces different results.' },
          {
            type: 'table',
            headers: ['Unit', 'What it means', 'Example', 'When to use'],
            rows: [
              ['Days', 'Every calendar day, including weekends and holidays', '7 days is always 7 days', 'Fixed durations, payment terms, warranties'],
              ['Weeks', 'A multiple of 7 days', '2 weeks = 14 days exactly', 'Weekly schedules, short sprints, notice periods'],
              ['Months', 'A calendar month, so 28 to 31 days', '1 month from 31 January is 28/29 February, not 3 March', 'Monthly billing, subscriptions, rent'],
              ['Years', 'A calendar year, 365 or 366 days', '1 year from 29 February 2024 (leap) goes to 28 February 2025 (common)', 'Annual contracts, yearly renewals, age calculations'],
            ],
          },
          { type: 'p', text: 'This calculator defaults to days, so a "month" is never silently treated as 30 days. If you need to add calendar months or years instead, switch the unit selector. The result then depends on the length of that particular month, and month-end dates use intelligent clamping.' },
          { type: 'note', text: 'Adding weeks is the one shortcut that is always safe: adding 7, 14, or 21 days is exactly the same as adding 1, 2, or 3 weeks, with no ambiguity.' },
          { type: 'h3', text: 'Month Arithmetic and End-of-Month Clamping' },
          { type: 'p', text: 'When you add or subtract months, the calculator tries to preserve the day-of-month. Adding 1 month to January 15 produces February 15; adding 1 month to February 15 produces March 15. This matches how most people think about "one month later."' },
          { type: 'p', text: 'The exception occurs when the target month has fewer days than the starting month. For example, January has 31 days, but February has only 28 or 29. Adding 1 month to January 31 cannot produce February 31 (it doesn\'t exist), so the calculator clamps to the last valid day: February 28 in common years or February 29 in leap years.' },
          { type: 'p', text: 'Example: January 31, 2026 + 1 month = February 28, 2026 (not March 2 or 3). The calculator respects month boundaries rather than treating months as fixed 30-day periods. This behavior aligns with ISO 8601 date/time standards and matches user expectations for monthly billing cycles.' },
          { type: 'h3', text: 'Year Arithmetic and Leap Day Handling' },
          { type: 'p', text: 'Adding or subtracting years preserves the month and day when possible. January 15, 2025 + 1 year = January 15, 2026. The complication arises with February 29 (leap day), which only exists in leap years.' },
          { type: 'p', text: 'Example: February 29, 2024 (leap year) + 1 year = February 28, 2025 (common year). The calculator clamps to February 28 because February 29, 2025 doesn\'t exist. This follows the principle that the result should be as close as possible to the original day-of-month.' },
          { type: 'p', text: 'Conversely: February 28, 2025 + 1 year = February 28, 2026 (both common years, no clamping needed). The result stays on the 28th because neither year has a 29th.' },
          { type: 'note', text: '[Image: month-clamping-diagram.png | Alt: "Diagram showing how Jan 31 + 1 month clamps to Feb 28/29" | Caption: "Month arithmetic preserves day-of-month when possible, clamping to month-end when necessary"]' },
        ],
      },
      {
        heading: 'Why "Months Between Dates" Is Ambiguous',
        blocks: [
          { type: 'p', text: 'Ask two sources how many months lie between June 23, 2023 and September 25, 2025 and you may receive two different answers. Neither is necessarily wrong — they follow different definitions of a "month." This ambiguity exists because "month" can mean either a calendar month (variable length) or an average month (fixed length).' },
          {
            type: 'table',
            headers: ['Method', 'Rule', 'June 23, 2023 to Sep 25, 2025 (825 days)'],
            rows: [
              ['Calendar anniversaries', 'Count complete months by day of month, then leftover days', '27 months, 2 days'],
              ['Average month (30.44 days)', 'Divide the day count by 365.25 ÷ 12', '≈ 27.1 months'],
              ['Fixed 30-day month', 'Divide day count by 30', '27.5 months'],
            ],
          },
          { type: 'p', text: 'The anniversary method is the one that agrees with real life: subscriptions renew on the same day of the month, babies turn one month old on the same date, rent is due on the same day each month, and contract periods run in whole calendar months. This is the method used by this calculator when you select "months" as the unit.' },
          { type: 'p', text: 'The average-month method (365.25 days per year ÷ 12 months = 30.4375 days per month) is used for statistical averages and rough estimates. It\'s simpler for quick mental math but drifts further from calendar reality the longer the span. Financial calculations requiring precise day counts use actual day counting methods, not average months.' },
          { type: 'p', text: 'The fixed 30-day method (sometimes called "30/360" in finance) treats every month as 30 days and every year as 360 days. It\'s used in certain bond and loan calculations for consistency but doesn\'t match the real calendar. Unless you\'re in a specialized financial domain using 30/360 conventions, use calendar months instead.' },
          { type: 'p', text: 'When communicating calculated dates, always specify the method: "27 calendar months" or "825 days" avoids ambiguity. The ISO 8601 standard recommends using duration notation (P27M2D = period of 27 months and 2 days) for precision. Source: ISO - ISO 8601 date and time format (https://www.iso.org/iso-8601-date-and-time-format.html)' },
        ],
      },
      {
        heading: 'International Date Calculation Considerations',
        blocks: [
          { type: 'p', text: 'Date calculations follow the Gregorian calendar, which is the international civil calendar used in virtually all countries. However, several aspects of date handling vary by country and culture, affecting how results should be interpreted.' },
          { type: 'h3', text: 'Date Format Variations' },
          { type: 'p', text: 'Different countries write dates in different orders, which can cause confusion when interpreting inputs or sharing results:' },
          {
            type: 'ul',
            items: [
              'ISO 8601 (International): YYYY-MM-DD (2026-03-15) — unambiguous, sorts correctly',
              'United States: MM/DD/YYYY (03/15/2026) — month first',
              'Europe and much of world: DD/MM/YYYY (15/03/2026) — day first',
              'Japan, China, Korea: YYYY/MM/DD (2026/03/15) — aligns with ISO 8601',
            ],
          },
          { type: 'p', text: 'This calculator uses the ISO 8601 order internally (year-month-day) to avoid ambiguity. When entering or sharing dates, always clarify the format: "March 15, 2026" or "2026-03-15" is clearer than "03/15/2026" (which could be misread as May 3 in many countries).' },
          { type: 'h3', text: 'Business Day Conventions' },
          { type: 'p', text: 'The definition of "business days" varies by country and region:' },
          {
            type: 'ul',
            items: [
              'Most Western countries: Monday through Friday (Saturday and Sunday are weekend)',
              'Middle East: Sunday through Thursday (Friday and Saturday are weekend)',
              'Some countries: Saturday is a half-day or working day',
              'Public holidays: Vary significantly by country, state/province, and sometimes city',
            ],
          },
          { type: 'p', text: 'This calculator counts all calendar days. If you need business-day calculations, use the Working Days Calculator and manually account for local holiday calendars. Never assume a date that looks like a "working day" on a standard Monday-Friday calendar is actually a working day in a specific country — always verify against local holiday lists.' },
          { type: 'h3', text: 'Calendar Adoption History' },
          { type: 'p', text: 'The Gregorian calendar was adopted on October 15, 1582 (skipping from October 4) in Catholic countries, but other countries adopted it centuries later. This affects historical date calculations:' },
          {
            type: 'ul',
            items: [
              'Catholic countries: 1582 (Spain, Portugal, Italy, Poland)',
              'Protestant Germany, Netherlands: 1700',
              'Great Britain and colonies (including future USA): September 1752',
              'Russia: February 1918 (skipped 13 days)',
              'Greece: 1923',
              'Turkey: 1926',
            ],
          },
          { type: 'p', text: 'For dates before a country\'s Gregorian adoption, historical records may use the Julian calendar, which differs by several days. This calculator uses the proleptic Gregorian calendar (extending Gregorian rules backward) for all calculations, which matches modern computing standards but may not match historical documents. Source: NASA - Calendars and their History (https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html)' },
          { type: 'note', text: '[Image: calendar-adoption-timeline.png | Alt: "World map showing when different countries adopted Gregorian calendar" | Caption: "Gregorian calendar adoption varied from 1582 to 1926, affecting historical date interpretation"]' },
        ],
      },
      {
        heading: 'Common Date Calculation Mistakes',
        blocks: [
          { type: 'p', text: 'Date calculation errors are surprisingly common, even with calculators. Understanding frequent mistakes helps you verify results and catch problems before they cause issues.' },
          {
            type: 'table',
            headers: ['Mistake', 'Why it\'s wrong', 'Correct approach', 'Example'],
            rows: [
              ['Assuming every month has 30 days', 'Months have 28-31 days', 'Use real month lengths or month unit', '1 month from Jan 31 ≠ 30 days'],
              ['Treating 365 days as "one year"', 'Leap years have 366 days', 'Use year unit for exact anniversary', '365 days from Feb 29, 2024 ≠ Feb 28, 2025'],
              ['Counting the starting date as "day 1"', 'Creates off-by-one error', 'Start counting from day after', 'Jan 1 + 1 day = Jan 2, not Jan 1'],
              ['Forgetting year boundaries', 'Dec 25 + 10 days crosses to new year', 'Check if result month is January', 'Dec 25, 2026 + 10 = Jan 4, 2027'],
              ['Confusing calendar days with business days', 'Business days exclude weekends/holidays', 'Use Working Days Calculator for business days', '30 calendar days ≠ 30 business days'],
              ['Ignoring time zones for timestamps', 'Affects exact date boundaries', 'Use midnight in one consistent time zone', 'Midnight UTC ≠ midnight local time'],
              ['Assuming all years start on January 1', 'Fiscal years vary', 'Clarify calendar vs. fiscal year', 'FY2026 may start in Oct 2025'],
              ['Not checking for leap years', 'Feb 29 only exists in leap years', 'Verify if year is leap year', '2026 is not a leap year (not divisible by 4)'],
            ],
          },
          { type: 'h3', text: 'Verification Strategies' },
          { type: 'p', text: 'Professional practice requires verifying date calculations, especially for legal, financial, or business-critical uses. Use these strategies:' },
          {
            type: 'ol',
            items: [
              'Round-trip verification: If you calculated a future date, calculate backward from that result to verify you return to the start date.',
              'Boundary checking: Manually verify any calculation that crosses month-end (day 28-31), year-end (December/January), or February.',
              'Tool comparison: Run the same calculation in a second calculator (or manual counting) and confirm results match.',
              'Common-sense check: Does the weekday make sense? Is the month logical? Does a "30-day" period that lands 31 days later indicate an error?',
              'Unit verification: Confirm you used the right unit (days vs. months vs. years). Using days when you meant months is a common error.',
              'Calendar reference: Physically look at a calendar for short spans (< 60 days) to visually verify the path.',
            ],
          },
          { type: 'p', text: 'For critical applications (contract deadlines, statute of limitations, financial settlements), have a second person independently verify the calculation. Automated tools are reliable for arithmetic but can\'t verify that you chose the correct inputs or interpretation.' },
        ],
      },
      {
        heading: 'Date Calculator Examples',
        blocks: [
          { type: 'p', text: 'These examples cover common calculations and edge cases. Each can be verified by entering the same values in the calculator above.' },
          {
            type: 'table',
            headers: ['Starting date', 'Operation', 'Result', 'Notes'],
            rows: [
              ['15 March 2026', '+45 days', '29 April 2026 (Wednesday)', 'Crosses one month boundary'],
              ['15 January 2026', '+30 days', '14 February 2026 (Saturday)', 'Crosses into February (28 days)'],
              ['31 January 2026', '+1 day', '1 February 2026 (Sunday)', 'Month boundary transition'],
              ['20 December 2026', '+20 days', '9 January 2027 (Saturday)', 'Crosses year boundary'],
              ['28 September 2026', '+100 days', '6 January 2027 (Wednesday)', 'Large span across year'],
              ['5 January 2026', '−10 days', '26 December 2025 (Friday)', 'Backward across year'],
              ['31 January 2026', '−31 days', '31 December 2025 (Wednesday)', 'Full month backward'],
              ['15 February 2024', '+15 days', '1 March 2024 (Friday)', 'Crosses leap-year February (29 days)'],
              ['15 February 2026', '+15 days', '2 March 2026 (Monday)', 'Crosses common-year February (28 days)'],
              ['31 January 2026', '+1 month', '28 February 2026 (Saturday)', 'Month-end clamping'],
              ['31 January 2024', '+1 month', '29 February 2024 (Thursday)', 'Month-end clamping in leap year'],
              ['29 February 2024', '+1 year', '28 February 2025 (Friday)', 'Leap day to common year'],
              ['1 March 2023', '+365 days', '29 February 2024 (Thursday)', '365 days crosses into leap year'],
            ],
          },
          { type: 'p', text: 'The examples highlight critical test cases: month boundaries (rows 1-3), year boundaries (rows 4-7), leap years (rows 8-9, 13), month arithmetic clamping (rows 10-11), and leap day transitions (row 12). These are the scenarios most likely to produce errors in manual calculations or simple algorithms.' },
          { type: 'note', text: '[Image: date-calculation-examples-chart.png | Alt: "Visual chart showing date calculation examples with timelines" | Caption: "Date calculations handle month boundaries, year boundaries, and leap years automatically"]' },
        ],
      },
      {
        heading: 'How Date Calculations Work: Technical Implementation',
        blocks: [
          { type: 'p', text: 'Understanding the calculator\'s internal logic helps interpret results and diagnose unexpected outputs.' },
          { type: 'h3', text: 'Algorithm Overview' },
          { type: 'p', text: 'The calculator uses the browser\'s native JavaScript Date object, which implements the ECMAScript specification for date/time handling. This specification mandates:' },
          {
            type: 'ol',
            items: [
              'Dates are represented as milliseconds since January 1, 1970 00:00:00 UTC (Unix epoch).',
              'Calendar arithmetic follows the proleptic Gregorian calendar (extending Gregorian rules to all past dates).',
              'Month lengths follow Gregorian rules: 31 days (Jan, Mar, May, Jul, Aug, Oct, Dec), 30 days (Apr, Jun, Sep, Nov), 28/29 days (Feb based on leap year rule).',
              'Leap years are determined by the Gregorian rule: divisible by 4, except centuries unless also divisible by 400.',
            ],
          },
          { type: 'h3', text: 'Date Arithmetic Process' },
          { type: 'p', text: 'When you calculate a new date:' },
          {
            type: 'ol',
            items: [
              'Input parsing: The starting date is parsed into year, month (0-11 in JavaScript), and day components.',
              'Arithmetic operation: Days are added to the day component; weeks are multiplied by 7 and treated as days; months are added to the month component; years are added to the year component.',
              'Normalization: If day exceeds month length, it rolls into the next month. If month exceeds 11, it rolls into the next year. This happens automatically in the Date object.',
              'Month-end clamping (for month/year units): If the resulting day doesn\'t exist in the target month (e.g., Feb 31), it clamps to the last valid day.',
              'Output formatting: The result is converted back to a human-readable date string with weekday.',
            ],
          },
          { type: 'h3', text: 'Time Zone Neutrality' },
          { type: 'p', text: 'This calculator operates on calendar dates, not timestamps with times. All calculations use local midnight (00:00:00) in your device\'s time zone. This means:' },
          {
            type: 'ul',
            items: [
              'Time of day never affects the result — 3:00 PM and 9:00 AM on the same date produce identical calculations.',
              'Daylight saving time transitions don\'t change date calculations — a calendar day is always one day, even if it lasted 23 or 25 hours.',
              'Time zone differences don\'t affect results — March 15 is March 15 everywhere, regardless of UTC offset.',
            ],
          },
          { type: 'p', text: 'If you need time-aware calculations (e.g., "exactly 24 hours from now" during DST), use a time duration calculator instead. For timestamp conversion and time zone handling, see the IANA Time Zone Database (https://www.iana.org/time-zones).' },
          { type: 'h3', text: 'Standards Compliance' },
          { type: 'p', text: 'The calculator\'s date handling aligns with international standards:' },
          {
            type: 'ul',
            items: [
              'ISO 8601: International standard for date and time formatting (YYYY-MM-DD format, duration notation).',
              'Gregorian calendar: Universal civil calendar defined by papal decree in 1582 and now used worldwide.',
              'ECMAScript specification: Defines JavaScript Date object behavior, ensuring consistent calculations across browsers and platforms.',
            ],
          },
          { type: 'p', text: 'Sources: ISO - ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), NASA - Calendars and their History (https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html), ECMA International - ECMAScript Language Specification (https://tc39.es/ecma262/)' },
        ],
      },
      {
        heading: 'Leap Years and Date Calculations',
        blocks: [
          { type: 'p', text: 'Leap years add one day — February 29 — to synchronize the calendar with Earth\'s orbital period. This extra day affects any calculation that crosses February in a leap year.' },
          { type: 'h3', text: 'The Gregorian Leap Year Rule' },
          { type: 'p', text: 'A year is a leap year if: It is divisible by 4 AND (it is NOT divisible by 100 OR it is divisible by 400). This creates a 400-year cycle:' },
          {
            type: 'table',
            headers: ['Year', 'Divisible by 4?', 'Divisible by 100?', 'Divisible by 400?', 'Leap Year?'],
            rows: [
              ['2024', 'Yes', 'No', 'N/A', 'Yes'],
              ['2025', 'No', 'N/A', 'N/A', 'No'],
              ['2026', 'No', 'N/A', 'N/A', 'No'],
              ['2000', 'Yes', 'Yes', 'Yes', 'Yes'],
              ['1900', 'Yes', 'Yes', 'No', 'No'],
              ['2100', 'Yes', 'Yes', 'No', 'No'],
              ['2400', 'Yes', 'Yes', 'Yes', 'Yes'],
            ],
          },
          { type: 'p', text: 'The 400-year cycle contains exactly 146,097 days (97 leap years × 366 days + 303 common years × 365 days = 146,097 days). This averages to 365.2425 days per year, closely matching Earth\'s actual orbital period of 365.2422 days. The tiny discrepancy accumulates to only one day every 3,236 years.' },
          { type: 'h3', text: 'Impact on Date Calculations' },
          { type: 'p', text: 'Example 1 - Crossing Leap February: | March 1, 2023 to March 1, 2024 = 366 days (2024 is a leap year) | March 1, 2024 to March 1, 2025 = 365 days (2025 is not a leap year) | The same "one year" span differs by one day depending on whether it includes February 29.' },
          { type: 'p', text: 'Example 2 - Month Calculations Through February: | January 15, 2024 + 1 month = February 15, 2024 | February 15, 2024 + 1 month = March 15, 2024 | Adding two months individually (Jan→Feb→Mar) produces the same result as adding 2 months directly, but the intermediate steps show February\'s leap day.' },
          { type: 'p', text: 'Example 3 - Leap Day Birthdays: | Person born February 29, 2000 | February 29, 2000 + 1 year = February 28, 2001 (clamped, since Feb 29 2001 doesn\'t exist) | February 29, 2000 + 4 years = February 29, 2004 (next leap year) | Leap day birthdays legally occur on February 28 in common years in most jurisdictions, but some use March 1. Always verify local legal definitions for age-dependent rights.' },
          { type: 'h3', text: 'Leap Seconds vs. Leap Years' },
          { type: 'p', text: 'Leap years should not be confused with leap seconds. Leap years adjust the calendar year to match Earth\'s orbit. Leap seconds adjust atomic clock time (UTC) to match Earth\'s rotation, which is gradually slowing. Leap seconds have no effect on calendar date calculations.' },
          { type: 'p', text: 'As of 2024, 27 leap seconds have been added since 1972, all positive (adding one second, not subtracting). The International Earth Rotation and Reference Systems Service (IERS) announces leap seconds about six months in advance. Source: IERS - Earth Rotation and Leap Seconds (https://www.iers.org/)' },
          { type: 'p', text: 'Date calculators ignore leap seconds because they work with calendar days, not precise timestamps. For applications requiring leap-second awareness (GPS, astronomical calculations, network time protocols), consult specialized time standards from NIST: https://www.nist.gov/pml/time-and-frequency-division/leap-seconds-faqs' },
          { type: 'note', text: '[Image: leap-year-cycle-infographic.png | Alt: "Infographic showing 400-year leap year cycle with 97 leap years" | Caption: "The Gregorian calendar averages 365.2425 days per year using a precise leap year rule"]' },
        ],
      },
      {
        heading: 'Related Date Tools',
        blocks: [
          { type: 'p', text: 'Date calculations are part of a larger toolkit for time-based planning. Here\'s when to use each tool:' },
          {
            type: 'ul',
            items: [
              '[Days Between Dates](/calculators/days-between-dates) — When you know both dates and need the elapsed days, weeks, months, or years between them.',
              '[Working Days Calculator](/calculators/working-days) — When you need weekday counts (Monday-Friday), excluding weekends but including holidays.',
              '[Business Date Calculator](/calculators/business-date-calculator) — When you need to add/subtract business days from a date, skipping weekends.',
              '[Deadline Calculator](/calculators/deadline-calculator) — When you need to plan deadlines with buffers, working backward from due dates.',
              '[Recurring Date Calculator](/calculators/recurring-date-calculator) — When you need to generate a series of dates (weekly meetings, monthly billing, etc.).',
              '[Day of the Week Calculator](/calendar/day-of-week) — When you need to know what weekday a date falls on.',
              '[Age Calculator](/calculators/age-calculator) — When you need to calculate someone\'s age from their birth date.',
              '[Leap Year Calculator](/calendar/leap-year) — When you need to determine if a specific year is a leap year.',
              '[Day of Year Calculator](/calendar/day-of-year) — When you need the ordinal day number (1-365/366) for a date.',
            ],
          },
          { type: 'p', text: 'For conceptual explanations, see the guides: [Date Calculations Guide](/guides/date-calculations) explains calendar arithmetic in depth, [Add/Subtract Days Guide](/guides/add-subtract-days) shows worked examples, and [Leap Years Guide](/guides/leap-years) explains the Gregorian calendar rules.' },
        ],
      },
    ],
    guideSlugs: ['date-calculations', 'add-subtract-days', 'leap-years', 'calendar-systems'],
    related: ['days-between-dates', 'working-days', 'business-date-calculator', 'deadline-calculator', 'recurring-date-calculator', 'day-of-week', 'age-calculator'],
    faqs: [
      ['What happens if I add days that cross February?', 'The calculator automatically accounts for February\'s length. In common years (like 2026), February has 28 days; in leap years (like 2024), it has 29. Adding 30 days from January 31 gives you a date in March, not February, because 30 days exceeds February\'s length. Verification: Jan 31 + 30 days = Mar 2 (2026) or Mar 1 (2024).'],
      ['Can I subtract days instead of adding?', 'Yes. Enter a negative number (e.g., -30) to move backward in time. The calculator handles month and year boundaries correctly in reverse. Example: January 5, 2026 - 10 days = December 26, 2025.'],
      ['How do I add months without changing the day?', 'Switch the unit from "days" to "months". The calculator preserves the day-of-month when possible. Example: January 15 + 1 month = February 15. Exception: if the target month has fewer days (like February when starting from Jan 31), it clamps to the last valid day (Feb 28/29).'],
      ['What\'s the difference between adding 30 days and adding 1 month?', '30 days is exactly 30 calendar days, regardless of month boundaries. Adding 1 month moves to the same day-of-month in the next month (or the last day if it doesn\'t exist). Example: Jan 15 + 30 days = Feb 14, but Jan 15 + 1 month = Feb 15.'],
      ['How many months are between two dates?', 'Count calendar anniversaries: complete months from the earlier date, then leftover days. Example: June 23, 2023 to September 25, 2025 = 27 months and 2 days (totaling 825 days). The [Days Between Dates calculator](/calculators/days-between-dates) provides this breakdown automatically.'],
      ['Is adding 365 days the same as adding 1 year?', 'Not always. Adding 1 year moves to the same date next year (Jan 15, 2026 → Jan 15, 2027). Adding 365 days counts exactly 365 days, which may land on a different date if a leap year is involved. Example: March 1, 2023 + 365 days = February 29, 2024 (leap day).'],
      ['Why does adding 1 month to January 31 give February 28/29 instead of March 2/3?', 'This is called "month-end clamping." The calculator tries to preserve the day-of-month (31st), but February has only 28 or 29 days. Rather than rolling into March, it clamps to February\'s last valid day. This matches how most people expect monthly calculations to work (e.g., rent due on the 31st is due on Feb 28 in February).'],
      ['How do I calculate a date without a calculator?', 'Break the interval at month boundaries: (1) Count days remaining in the starting month, (2) Add full months in between, (3) Add days in the final month. Always verify the month lengths and check for leap years. For short spans (< 30 days), counting on a physical calendar works well.'],
      ['What if I\'m calculating dates before 1582?', 'The calculator uses the proleptic Gregorian calendar, extending Gregorian rules backward to all dates. Historical dates before a country\'s Gregorian adoption may differ from contemporary records, which used the Julian calendar. For historical research, verify calendar system conversions separately.'],
      ['Does daylight saving time affect date calculations?', 'No. Date calculations work with calendar days (midnight to midnight), not elapsed hours. A calendar day is always one day, even if clocks shift forward or backward. For duration calculations sensitive to clock time, use a time duration tool instead.'],
    ],
    sources: [
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['NIST — What Time is It? FAQs', 'https://www.nist.gov/pml/time-and-frequency-division/what-time-it-faqs'],
      ['NASA — Calendars and their History', 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html'],
      ['IERS — Earth Rotation and Leap Seconds', 'https://www.iers.org/'],
      ['IANA — Time Zone Database', 'https://www.iana.org/time-zones'],
      ['Royal Museums Greenwich — Leap Years', 'https://www.rmg.co.uk/stories/topics/which-years-are-leap-years-can-you-have-leap-seconds'],
      ['Encyclopædia Britannica — Gregorian calendar', 'https://www.britannica.com/topic/Gregorian-calendar'],
      ['ECMA International — ECMAScript Specification', 'https://tc39.es/ecma262/'],
      ['CalculatorMe — Date Calculator Reference', 'https://calculatorme.org/date-calculator'],
      ['Unicode CLDR — Date and Time Patterns', 'https://cldr.unicode.org/'],
    ],
  },

  'days-between-dates': {
    answer: 'The days between dates calculator measures how many calendar days separate two dates. Enter a start date and an end date and it returns the elapsed day count, also called a date difference, using an exclusive count that does not include either named date.',
    intro: [
      'How many days are there between two dates? It is one of the most common date questions, and the answer depends on one decision: whether you count the first day, the last day, or neither. This calculator reports the elapsed gap — the number of midnights between the two dates — which is the convention used for time spans, project phases, and most general date difference questions.',
      'The tool also works in either direction, so the order of the two dates does not matter, and it counts real calendar days across February, 31-day months, and year boundaries. If you need weekdays only rather than every calendar day, see the section on calendar days versus working days below.',
    ],
    howTo: [
      'Enter the earlier date as the start date.',
      'Enter the later date as the end date.',
      'Select "Calculate result".',
      'Read the number of days on the first line. This is the elapsed gap: neither named date is counted as an extra day.',
      'The lines below break the same span into weeks and days, years, months, and days, and total months.',
      'If you need to include both dates in the count, add 1 to the first line — the reason is explained below.',
    ],
    sections: [
      { heading: 'Real-World Applications of Days Between Dates', blocks: [
        { type: 'p', text: 'Counting the days between two dates answers a surprising number of everyday and business questions, from how long a project will run to how many nights a hotel stay covers.' },
        { type: 'h3', text: 'Work and Finance' },
        { type: 'ul', items: [
          'Measuring a 30-day payment window from 15 March to 14 April 2026.',
          'Tracking the remaining days on a warranty that expires on 1 September 2027.',
          'Calculating notice periods and contractual deadlines between two agreed dates.',
        ] },
        { type: 'h3', text: 'Personal Planning' },
        { type: 'ul', items: [
          'Counting down the days to a wedding or holiday.',
          'Working out the length of a trip from departure to return.',
        ] },
        { type: 'note', text: '[Image: days-between-dates-applications.png | Alt: "Timeline marking a start date, an end date and the days counted between them" | Caption: "The gap between two dates drives deadlines and plans"]' },
      ] },
      { heading: 'International Considerations', blocks: [
        { type: 'p', text: 'The number of days between two dates is the same worldwide, but the convention for counting and the way the dates are written can differ.' },
        { type: 'ul', items: [
          'Date formats vary: day-month-year in much of Europe, month-day-year in the United States, and ISO order in technical data.',
          'Inclusive counting is required for leave and attendance, while exclusive counting is used for nights and elapsed time.',
          'A timestamp near midnight can fall on a different date in another time zone, so date-only inputs are safer.',
          'Business-day counts depend on regional weekends and holiday calendars.',
        ] },
        { type: 'p', text: 'According to ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), dates are written largest unit first, which removes the order ambiguity when two dates cross a border.' },
      ] },
      {
        heading: 'How Many Days Are Between Two Dates?',
        blocks: [
          { type: 'p', text: 'The number of days between two dates is the count of midnights that fall between them. From 1 January 2026 to 1 February 2026 there are 31 days, because January contains 31 days. From 1 January to 31 January there are 30 days, because the count runs from the first midnight after the start date up to the end date.' },
          { type: 'p', text: 'The same measurement is often called a date difference, a day counter, or simply "how many days between". All of them describe the same calculation, and the calculator above returns it for any pair of dates, past or future.' },
          { type: 'note', text: '[Image: days-between-midnights.png | Alt: "Number line showing two dates with the midnights counted between them" | Caption: "The days between two dates is the number of midnights between them"]' },
        ],
      },
      {
        heading: 'How the Days Between Dates Calculator Works',
        blocks: [
          { type: 'h3', text: 'Start date and end date' },
          { type: 'p', text: 'You supply two dates. The calculator converts each one to midnight on that calendar day, so the time of day you entered never affects the result.' },
          { type: 'h3', text: 'Calendar-day difference' },
          { type: 'p', text: 'The two midnights are compared and the difference is divided by the length of one calendar day. That gives a whole number of days, correct across any month or year boundary and unaffected by daylight saving.' },
          { type: 'h3', text: 'Order does not matter' },
          { type: 'p', text: 'The absolute difference is reported, so entering the later date first still returns a positive number. The calculator does not care which input is earlier.' },
        ],
      },
      {
        heading: 'How to Calculate the Number of Days Between Dates',
        blocks: [
          { type: 'p', text: 'To calculate the number of days between two dates by hand, break the interval at each month boundary: count the days left in the start month, add the complete months in between, then add the days used in the final month.' },
          { type: 'p', text: 'For example, 15 January to 15 March is 16 days in January, 28 days in February, and 15 days in March — 59 days in a common year, 60 in a leap year. The calculator does the same interval arithmetic on real calendar dates, so February length and the month rollover are never something you have to track.' },
          { type: 'p', text: 'One decision comes before any counting: whether the two named dates themselves are part of the count. The two conventions differ by exactly one day, and the next section explains which one applies.' },
          { type: 'note', text: '[Image: days-between-manual-calculation.png | Alt: "Worked diagram splitting a date interval at month boundaries for manual counting" | Caption: "Count the days left in the start month, add whole months, then add days in the final month"]' },
        ],
      },
      {
        heading: 'How Many Days Since a Date?',
        blocks: [
          { type: 'p', text: 'To find how many days have passed since a historical date, enter that date as the start date and today as the end date. The calculator returns the elapsed days from that moment to today — the answer to "how many days since…?" for a birthday, an event, a launch, or a deadline.' },
          { type: 'p', text: 'Because the count is exclusive, today itself is not counted as an extra day. If you want the number of days that includes both the original date and today, add 1.' },
          { type: 'p', text: 'The reverse question — how many days until a date — uses the same calculation with the dates swapped. For a live countdown in days and hours, use the [Countdown Calculator](/time/countdown).' },
        ],
      },
      {
        heading: 'Days Between Dates Examples',
        blocks: [
          {
            type: 'table',
            headers: ['From', 'To', 'Elapsed days', 'Inclusive (+1)'],
            rows: [
              ['1 January 2026', '31 January 2026', '30', '31'],
              ['1 January 2026', '1 February 2026', '31', '32'],
              ['28 February 2026', '1 March 2026', '1', '2'],
              ['31 December 2025', '1 January 2026', '1', '2'],
              ['15 March 2026', '15 April 2026', '31', '32'],
              ['28 September 2026', '25 December 2026', '88', '89'],
              ['1 February 2024', '1 March 2024', '29', '30'],
              ['1 December 2025', '1 March 2026', '90', '91'],
            ],
          },
          { type: 'p', text: 'The rows cover the four cases worth practising: two dates in the same month, two dates in different months, two dates in different years, and a span across a leap February. The seventh row is the leap-year case — 1 February to 1 March 2024 covers all 29 days of February 2024 — while the third row shows the single-day gap at the end of a common-year February. The eighth row crosses both a year boundary and a 31-day month.' },
        ],
      },
      {
        heading: 'Weeks, Months, and Years Between Dates',
        blocks: [
          { type: 'p', text: 'The day count on the first line of the result is the primary answer, but the same span can be expressed in other units — and the calculator prints them all. The second line gives weeks and days, the third breaks the span into calendar years, months, and days, and the fourth counts total months.' },
          { type: 'h3', text: 'Weeks between two dates' },
          { type: 'p', text: 'To convert days to weeks by hand, divide by 7 and keep the remainder: 825 days ÷ 7 = 117 with 6 left over, so 117 weeks and 6 days. The remainder is always between 0 and 6, and the two figures always multiply back to the original count (117 × 7 + 6 = 825). Any span that is a multiple of 7 days is a whole number of weeks with no remainder.' },
          { type: 'h3', text: 'Months and years between two dates' },
          { type: 'p', text: 'Months cannot be converted with division, because calendar months have different lengths. Instead the calculator counts calendar anniversaries: complete years from the earlier date first, then complete months, then the leftover days — the same rule the Age Calculator uses. The alternative-units lines apply the same walk, so 23 June 2023 to 25 September 2025 reports 825 days, 117 weeks and 6 days, 2 years, 3 months, and 2 days, and 27 months and 2 days — one span, four valid descriptions.' },
          { type: 'p', text: 'Total months is simply years × 12 + months, which is useful when comparing spans of different lengths. If you need to add months to a start date instead of counting them between two dates, that is calendar arithmetic with its own ambiguity — covered in the [Date Calculator](/calculators/date-calculator).' },
          { type: 'note', text: 'Dividing the day count by 30.44 (the average month length) gives a decimal month figure that will not match the anniversary count. Both appear online; the anniversary method is the one that agrees with birthdays and contract periods.' },
        ],
      },
      {
        heading: 'Inclusive vs Exclusive Date Counting',
        blocks: [
          { type: 'p', text: 'There are two correct answers to almost every "how many days between" question, and they differ by one day. Choosing the wrong one is the most common mistake in date arithmetic.' },
          {
            type: 'table',
            headers: ['Convention', 'What is counted', 'Mon 5 Jan to Fri 9 Jan'],
            rows: [
              ['Exclusive (elapsed gap)', 'Neither named date is counted as an extra day', '4 days'],
              ['Inclusive (schedule count)', 'Both the first and the last date are counted', '5 days'],
            ],
          },
          { type: 'p', text: 'The calculator uses the exclusive convention: it reports the elapsed gap, the number of midnights between the two dates. The inclusive count is always exactly one greater whenever the two dates differ.' },
          { type: 'h3', text: 'Which one do I need?' },
          { type: 'note', text: '[Image: inclusive-vs-exclusive-counting.png | Alt: "Diagram contrasting exclusive and inclusive date counting over the same week" | Caption: "Inclusive counting adds one day by including both endpoints"]' },
          {
            type: 'ul',
            items: [
              'Elapsed time, phases, and "how long between" — exclusive. A hotel stay from 1 January to 3 January is 2 nights.',
              'Schedules that include both ends — inclusive. Leave from Monday to Wednesday is 3 days away from work.',
              'Legal, tax, or contractual deadlines — check the wording of the rule itself, because jurisdictions differ on whether the first or last day is counted.',
            ],
          },
        ],
      },
      {
        heading: 'Calendar Days vs. Working Days',
        blocks: [
          { type: 'p', text: 'Every result on this page counts calendar days — Saturdays, Sundays, and public holidays included. That is the right answer for elapsed time, but it is usually the wrong answer for a business question.' },
          { type: 'p', text: 'A working day count excludes weekends, so the number is always lower. A business day count may also exclude public holidays, which differ by country, state, and industry. The two conventions produce different numbers from identical dates.' },
          {
            type: 'table',
            headers: ['Count type', 'Weekends', 'Holidays', 'Typical use'],
            rows: [
              ['Calendar days', 'Counted', 'Counted', 'Elapsed time, ages, countdowns'],
              ['Working days', 'Not counted', 'Not counted by default', 'Project schedules, delivery estimates'],
              ['Business days', 'Not counted', 'Varies by policy', 'Contracts, invoices, payment terms'],
            ],
          },
          { type: 'p', text: 'For weekday-only counting use the [Working Days Calculator](/calculators/working-days), which counts Monday to Friday across a range and states clearly that holidays are not removed automatically.' },
          { type: 'note', text: '[Image: calendar-days-vs-working-days.png | Alt: "Week calendar highlighting all seven calendar days versus only the five working days" | Caption: "Calendar-day counts include weekends; working-day counts exclude them"]' },
        ],
      },
      {
        heading: 'Common Mistakes When Counting Days',
        blocks: [
          {
            type: 'ul',
            items: [
              'Confusing inclusive and exclusive counts. If two people report answers that differ by one, this is almost always the reason.',
              'Counting the first day twice by hand, which silently turns an exclusive count into an inclusive one.',
              'Assuming February has 28 days without checking the year. A span crossing 29 February is one day longer.',
              'Assuming every month has 30 days when verifying a result.',
              'Reversing the dates. The calculator returns the same answer either way, but a manual count does not.',
              'Using calendar days for a deadline that is expressed in business days, or the other way round.',
            ],
          },
        ],
      },
      {
        heading: 'More Ways to Compare Two Dates',
        blocks: [
          { type: 'p', text: 'A day count is only one way to express a difference. Break the same span into weeks and days with the [Days Calculator](/calculators/days-calculator), find the weekday of either endpoint with the [Day of the Week calculator](/calendar/day-of-week), or compare two moments in clock time with the [Time Difference Calculator](/time/time-difference).' },
          { type: 'p', text: 'When the question runs in one direction instead — the date that falls before a deadline or a notice period worked backwards — enter a negative amount in the [Date Calculator](/calculators/date-calculator). The [Deadline Calculator](/calculators/deadline-calculator) adds business-day counting and buffers to that move.' },
          { type: 'p', text: 'For the conventions behind endpoint counting and why two sources can disagree by a day, read [How to Calculate Days Between Dates](/guides/days-between-dates).' },
        ],
      },
    ],
    guideSlugs: ['days-between-dates', 'date-calculations', 'working-days'],
    related: ['date-calculator', 'days-calculator', 'working-days', 'time-since-calculator'],
    faqs: [
      ['How many days are between 15 March 2026 and 14 April 2026?', '30 days, measured exclusively of the start date. March contributes 16 days from the 15th to the 31st, and April contributes 14 days, for a total of 30. Counting both endpoints inclusively would return 31. The result crosses no leap day, so it is the same in any year with the same month lengths.'],
      ['Does the result include the start date and the end date?', 'No. The calculator reports an exclusive elapsed gap, so neither named date is added as an extra day. If you need a count that includes both dates — for leave, bookings, or a schedule — add 1 to the result.'],
      ['How do I calculate how many days have passed since a date?', 'Enter the past date as the start date and today as the end date. The result is the number of elapsed days between them. This is the same calculation used for "how many days since" questions.'],
      ['How many weeks are between two dates?', 'Divide the day count by 7 and keep the remainder as the leftover days. 825 days is 117 weeks and 6 days, because 117 × 7 + 6 = 825. The calculator prints this on the second line of every result.'],
      ['What if I enter the later date first?', 'The result is unchanged. The calculator reports the absolute difference, so the order of the two inputs does not matter.'],
      ['Does this count weekends and holidays?', 'Yes. Every calendar day counts, including Saturdays, Sundays, and public holidays. If you need to exclude weekends, use the [Working Days Calculator](/calculators/working-days).'],
      ['How does it handle leap years?', 'The calculation follows the Gregorian calendar, so February contributes 29 days in a leap year and 28 otherwise. Any span that crosses 29 February is counted correctly without adjustment.'],
      ['How do I count the days in a hotel stay or rental?', 'Use exclusive counting for nights: 1 January to 3 January is 2 nights, because the checkout day is not a night spent. For the number of calendar days a rental is available, use the same result. If a policy counts every day including both endpoints, add 1.'],
    ],
    sources: [
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['NIST — What Time is It? FAQs', 'https://www.nist.gov/pml/time-and-frequency-division/what-time-it-faqs'],
      ['NASA — Calendars and their History', 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html'],
      ['Encyclopædia Britannica — Gregorian calendar', 'https://www.britannica.com/topic/Gregorian-calendar'],
      ['Royal Museums Greenwich — Time measurement', 'https://www.rmg.co.uk/stories/topics/time'],
      ['CalculatorMe — Days Between Dates', 'https://calculatorme.org/days-between-dates'],
      ['Unicode CLDR — Date patterns', 'https://cldr.unicode.org/'],
    ],
  },

  'days-calculator': {
    answer: 'A days calculator works out dates from a day count: what date is a number of days from today, what date was a number of days ago, and how many days fall between two dates. Enter a reference date and a number of days to get the calendar date in both directions.',
    intro: [
      'A days calculator answers the everyday questions that come up constantly: how many days from today is a deadline, what date is 90 days from now, how many days ago was that, and how many days are left before an event. It is deliberately simpler than a full date calculator — you give it a number of days, and it tells you the dates it points to.',
      'The reference date defaults to today, so the calculator works straight away without any setup. Change it when you need the count to start from a different day, such as an invoice date or a project start.',
    ],
    howTo: [
      'Enter the number of days you want to count.',
      'Choose the reference date. It defaults to today.',
      'Select "Calculate result".',
      'Read both directions: the date that falls after the reference date and the date that falls before it, each with its weekday.',
      'For two dates you already have, use the [Days Between Dates calculator](/calculators/days-between-dates) instead.',
    ],
    sections: [
      { heading: 'Real-World Applications of a Days Calculator', blocks: [
        { type: 'p', text: 'A days calculator converts a day count into a date, or a date into a day count, which is the core of most deadline and renewal questions.' },
        { type: 'h3', text: 'Business and Finance' },
        { type: 'ul', items: [
          'Finding the date 90 days after an invoice so a net-90 term can be tracked.',
          'Projecting a product launch 180 days from approval in early 2027.',
          'Checking what date was 60 days ago for a reporting cut-off.',
        ] },
        { type: 'h3', text: 'Personal Planning' },
        { type: 'ul', items: [
          'Working out when a subscription or membership renews.',
          'Planning a trip or a fitness goal that starts today and runs for a set number of days.',
        ] },
        { type: 'note', text: '[Image: days-calculator-applications.png | Alt: "Calendar with a start date and arrows to a future and past date" | Caption: "A day count maps directly to a calendar date"]' },
      ] },
      { heading: 'Common Mistakes and How to Avoid Them', blocks: [
        { type: 'p', text: 'Day-count errors usually come from counting the starting date as day one or from assuming every month is 30 days.' },
        { type: 'table', headers: ['Mistake', 'Why it is wrong', 'Correct approach', 'Example'], rows: [
          ['Counting the start date as day one', 'Calendar offsets exclude the start date', 'Add the day count to the start date directly', '1 January plus 1 day is 2 January'],
          ['Assuming a month has 30 days', 'Months range from 28 to 31 days', 'Walk the real calendar month by month', '31 January plus 30 days is 2 March'],
          ['Ignoring leap years', 'February can have 29 days', 'Use the Gregorian rule for the actual year', '1 February plus 29 days is 1 March 2028'],
          ['Using hour-based arithmetic', 'DST days are 23 or 25 hours', 'Count calendar days for date questions', 'Adding one day is not always 24 hours'],
        ] },
      ] },
      { heading: 'International Considerations', blocks: [
        { type: 'p', text: 'A day count is universal, but the date it produces depends on the calendar and on how the result is written and used.' },
        { type: 'ul', items: [
          'ISO 8601 writes dates as YYYY-MM-DD, while local formats differ and can be misread.',
          'Business days vary by country because weekends and public holidays differ.',
          'A reference date taken from one time zone may be the next date in another near midnight.',
          'Some calendars outside the Gregorian system count months and leap days differently.',
        ] },
        { type: 'p', text: 'According to ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), calendar-day arithmetic should use the proleptic Gregorian calendar, which this calculator follows.' },
      ] },
      {
        heading: 'What Is a Days Calculator?',
        blocks: [
          { type: 'p', text: 'A days calculator converts a number of days into calendar dates, and calendar dates back into a number of days. It is the general-purpose tool for day-based questions, while the more specific calculators handle one direction each: adding days, subtracting days, or measuring the gap between two dates.' },
          { type: 'p', text: 'Real-world applications include invoice due dates (Net 30, Net 60), warranty expirations, project timelines, prescription refills, subscription renewals, and legal deadlines. The bidirectional display (both forward and backward dates) helps verify calculations and plan in both directions simultaneously.' },
          { type: 'note', text: '[Image: days-calculator-bidirectional.png | Alt: "Diagram showing days calculator computing dates in both directions from reference point" | Caption: "Days calculators show both future and past dates from a reference point"]' },
          { type: 'p', text: 'It counts calendar days, meaning every day including weekends and holidays. If the question is about working days or business days, the count must exclude weekends, and the [Working Days Calculator](/calculators/working-days) is the right tool for that.' },
        ],
      },
      {
        heading: 'Calculate Days From Today',
        blocks: [
          { type: 'p', text: 'Leave the reference date on today and enter a positive number of days. The calculator returns the calendar date that falls that many days from now, along with the weekday it lands on. This is the fastest answer to "what date is 30 days from today?" or "when is 60 days from now?".' },
          { type: 'component', name: 'days-from-today' },
          { type: 'p', text: 'The table above recalculates every time you open the page, so it is never out of date. For a custom number, use the calculator above.' },
          { type: 'note', text: '[Image: days-from-today-table.png | Alt: "Table of common day offsets such as 30, 60 and 90 days from today with their calendar dates" | Caption: "Common day offsets from today, recalculated each time the page loads"]' },
        ],
      },
      {
        heading: 'Calculate Days After a Date',
        blocks: [
          { type: 'p', text: 'To count from a date other than today, set the reference date and enter a positive day count. The result is the date that follows the reference date by exactly that many calendar days — useful for payment terms, notice periods, delivery estimates, and any deadline expressed as "N days after…"' },
          { type: 'p', text: 'The calculation crosses month and year boundaries on its own, so a 90-day count from a date in November lands in the following February without you adjusting for the length of each month.' },
        ],
      },
      {
        heading: 'Calculate Days Before a Date',
        blocks: [
          { type: 'p', text: 'A negative day count points backwards. The calculator shows the date that falls before the reference date, which answers "what date was 30 days ago?" and "N days before the hearing date" style questions.' },
          { type: 'p', text: 'Both directions are shown together so you can see the full window around the reference date — the kind of check people usually do when they are working out a return window, a notice period, or a lookback period.' },
          { type: 'note', text: '[Image: days-before-date-timeline.png | Alt: "Timeline showing a reference date with dates 30 and 90 days before it marked" | Caption: "Negative offsets point backwards to the date that falls before the reference date"]' },
        ],
      },
      {
        heading: 'Calculate Days Between Dates',
        blocks: [
          { type: 'p', text: 'When you already know both dates, the question changes from "what date is N days away" to "how many days are between these two dates". That is a measurement rather than an offset, and it belongs to the [Days Between Dates calculator](/calculators/days-between-dates), which reports the elapsed day count for any pair of dates.' },
          { type: 'p', text: 'The two tools share the same rules: calendar days only, and no counting of an extra day for either endpoint unless you add 1 for an inclusive count.' },
        ],
      },
      {
        heading: 'How Day Calculations Work',
        blocks: [
          { type: 'p', text: 'The calculator converts the reference date to a calendar day, adds the number of days you entered, and lets the calendar absorb any overflow into the following month or year. Going backwards uses the same mechanism with a negative count, borrowing days from the previous month when the subtraction passes day 1.' },
          { type: 'p', text: 'Because the arithmetic is done on calendar dates, daylight saving has no effect: a day always counts as one day even when clocks move forward or back. Leap years are handled automatically, so February contributes 29 days in a leap year.' },
          { type: 'note', text: '[Image: day-calculation-overflow.png | Alt: "Diagram showing day counts overflowing from one month into the next and into the next year" | Caption: "Adding or subtracting days lets the calendar absorb overflow into the following month or year"]' },
          {
            type: 'ul',
            items: [
              '1 week = 7 days, always.',
              '1 month = 28, 29, 30, or 31 days, depending on the month and year.',
              '1 common year = 365 days; 1 leap year = 366 days.',
            ],
          },
        ],
      },
      {
        heading: 'Days Calculator Examples',
        blocks: [
          { type: 'p', text: 'Using 28 September 2026 as the reference date, these are the dates the calculator returns:' },
          {
            type: 'table',
            headers: ['Offset', 'Date', 'Weekday'],
            rows: [
              ['7 days after', '5 October 2026', 'Monday'],
              ['30 days after', '28 October 2026', 'Wednesday'],
              ['60 days after', '27 November 2026', 'Friday'],
              ['90 days after', '27 December 2026', 'Sunday'],
              ['100 days after', '6 January 2027', 'Wednesday'],
              ['30 days before', '29 August 2026', 'Saturday'],
              ['90 days before', '30 June 2026', 'Tuesday'],
            ],
          },
          { type: 'p', text: 'Notice the last two rows: the 100-day count crosses into the next year, and one of the backward counts lands on a Saturday. Weekends matter when the date is a deadline, which is what the working-day tools are for.' },
        ],
      },
      {
        heading: 'Common Questions About Day Counts',
        blocks: [
          { type: 'p', text: 'The three questions that come up most often are whether the starting day is counted, whether weekends are skipped, and what happens when a count crosses February. The starting day is never counted as day one — adding 1 day moves to the very next day. Weekends are always included in a plain day count. February contributes 28 or 29 days depending on the year, and the calculator checks that for you.' },
          { type: 'p', text: 'For the wider picture, [How Date Calculations Work](/guides/date-calculations) explains endpoint conventions, unit differences, and the edge cases that make two answers disagree by a day. When the count points at the end of the year rather than an arbitrary date, the [Day of Year Calculator](/calendar/day-of-year) reports exactly how many days remain in the year, and when the same count needs to repeat on a schedule, the [Recurring Date Calculator](/calculators/recurring-date-calculator) generates the whole series at once.' },
        ],
      },
    ],
    guideSlugs: ['date-calculations', 'add-subtract-days'],
    related: ['days-between-dates', 'date-calculator'],
    faqs: [
      ['What date is 90 days from 1 January 2027?', '1 April 2027. January contributes 30 days from 2 January to 31 January, February contributes 28 days, March contributes 31 days, and the one remaining day lands on 1 April. The segment totals add to 90. Reverse the arithmetic by subtracting 90 days from 1 April 2027 to confirm the original date.'],
      ['What date is a number of days from today?', 'Enter the number of days and leave the reference date on today. The calculator returns the calendar date and weekday. The "Days From Today" table above already shows the most common offsets, updated each time you load the page.'],
      ['Does a days calculator include weekends?', 'Yes. Plain day counts include Saturdays, Sundays, and holidays. Only working-day or business-day calculations exclude weekends, and those are handled by the [Working Days Calculator](/calculators/working-days).'],
      ['Is a day count the same as a date difference?', 'They are two directions of the same measurement. A day count starts from a known date and asks which date you reach; a date difference starts from two known dates and asks how far apart they are. Use [Days Between Dates](/calculators/days-between-dates) for the second case.'],
      ['What happens when the count crosses a leap year?', 'February contributes 29 days in a leap year and 28 otherwise, so the calculator lands on the correct date without any manual adjustment.'],
      ['Does a days calculator count the starting day?', 'No. Adding 1 day moves to the very next calendar day, so the starting date is day zero. If you need a count that includes the starting day, add 1 to the result.'],
      ['How many days is 90 days from now?', 'Enter 90 and leave the reference date on today. The result is the date exactly 90 calendar days ahead, with its weekday. The same offset can be read for any other reference date by changing the date field.'],
      ['Can I use this for business days instead of calendar days?', 'Not on this page. Every result here counts calendar days, including weekends and holidays. For Monday-to-Friday counting, use the [Working Days Calculator](/calculators/working-days) or the [Business Date Calculator](/calculators/business-date-calculator).'],
    ],
    sources: [
      ['NIST — What Time is It? FAQs', 'https://www.nist.gov/pml/time-and-frequency-division/what-time-it-faqs'],
      ['NASA — Calendars and their History', 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html'],
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['Encyclopædia Britannica — Gregorian calendar', 'https://www.britannica.com/topic/Gregorian-calendar'],
      ['CalculatorMe — Days Calculator', 'https://calculatorme.org/days-calculator'],
    ],
  },

  'recurring-date-calculator': {
    answer: 'Generate a schedule of recurring dates from any starting date. Pick a repeat rule — days, weeks, months, years, or selected weekdays — and the calculator lists every occurrence, states how it handles short months, and lets you download the schedule as CSV or an ICS calendar file.',
    intro: [
      'A recurring date calculator answers the questions that come up constantly in planning: what are the billing dates for the next year, which Sundays fall inside this period, when is rent due if the lease started on the 31st, or what does a twice-monthly pay schedule look like from here. Instead of moving one date at a time, it builds the entire sequence in a single pass and shows you the whole pattern at once.',
      'Enter the first date in the series, choose how often the date should repeat, and set how many dates you need — up to 100 at a time. Optionally add a stopping date so the schedule never runs past a deadline. Each result is shown with its weekday, so a schedule that lands on a weekend is obvious before you commit to it.',
    ],
    howTo: [
      'Enter the first date of the series.',
      'Choose the repeat rule: days, weeks, months, years, or selected weekdays.',
      'Set the interval — for example, every 14 days or every 2 months — and how many dates to generate.',
      'Optionally set a date the schedule must stop on or before.',
      'Select "Generate schedule", then download the result as CSV or ICS if you need it elsewhere.',
    ],
    sections: [
      { heading: 'Real-World Applications of Recurring Dates', blocks: [
        { type: 'p', text: 'Recurring dates turn a single rule into a full schedule, which is why they appear wherever something happens on a predictable cycle.' },
        { type: 'h3', text: 'Business Operations' },
        { type: 'ul', items: [
          'Generating monthly invoice dates for a net-30 billing cycle.',
          'Scheduling payroll every second Friday across a year.',
          'Planning preventive maintenance every 90 days from a service date.',
        ] },
        { type: 'h3', text: 'Personal and Education' },
        { type: 'ul', items: [
          'Listing weekly class dates for a term that skips holidays.',
          'Mapping a monthly subscription renewal onto the coming year.',
        ] },
        { type: 'note', text: '[Image: recurring-date-applications.png | Alt: "A repeating monthly schedule with each occurrence marked on a calendar" | Caption: "One rule produces a full list of dates"]' },
      ] },
      { heading: 'International Considerations', blocks: [
        { type: 'p', text: 'A recurrence rule is portable, but the dates it generates must respect local calendars, weekends and time zones.' },
        { type: 'ul', items: [
          'The first day of the week differs: ISO uses Monday, the United States often uses Sunday, and some regions use Saturday.',
          'Public holidays are regional, so a weekly recurrence that avoids holidays needs a local holiday list.',
          'A recurring online meeting at a fixed local time shifts by an hour across daylight-saving changes.',
          'Monthly rules anchored to the 31st behave differently in months with fewer days.',
        ] },
        { type: 'p', text: 'According to ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), week-based rules should state the week start, and this calculator defaults to Monday-based weeks.' },
      ] },
      {
        heading: 'How the Recurring Date Calculator Works',
        blocks: [
          {
            type: 'ol',
            items: [
              'The first date is accepted exactly as entered.',
              'Each following date is produced by adding the chosen interval to the original start date, not to the previous result, so rounding never drifts.',
              'For weekday schedules, the calculator walks forward day by day and keeps only the dates that fall on the selected weekdays.',
              'Dates are checked against the optional stop date; anything beyond it is dropped from the list.',
            ],
          },
          { type: 'p', text: 'Because every occurrence is computed from the original start date, a monthly schedule does not slowly slip as months pass. The sequence stays anchored to the day of the month you chose, which matters for rent, subscriptions, and invoices.' },
          { type: 'note', text: '[Image: recurring-schedule-anchoring.png | Alt: "Diagram showing each occurrence computed from the original start date rather than the previous one" | Caption: "Anchoring every occurrence to the first date prevents drift in monthly and yearly schedules"]' },
        ],
      },
      {
        heading: 'Choosing the Interval',
        blocks: [
          {
            type: 'table',
            headers: ['Interval', 'How it repeats', 'Typical use'],
            rows: [
              ['Days', 'Every N calendar days from the start date', 'Every 14 days, project check-ins, medication schedules'],
              ['Weeks', 'Every N weeks on the same weekday', 'Weekly meetings, training sessions, weekly reviews'],
              ['Months', 'Same day of the month, every N months', 'Rent, subscriptions, quarterly invoices'],
              ['Years', 'Same date every N years', 'Birthdays, anniversaries, annual renewals'],
              ['Selected weekdays', 'Every matching weekday from the start date', 'Every Monday and Thursday, all Sundays in a period'],
            ],
          },
          { type: 'p', text: 'The interval is a whole number of 1 or more. An interval of 1 with a monthly rule gives a plain monthly schedule; an interval of 3 gives a quarterly one.' },
          { type: 'note', text: '[Image: recurring-interval-types.png | Alt: "Chart comparing day, week, month, year and selected-weekday repeat rules" | Caption: "Each repeat rule anchors the schedule differently: day and week intervals keep their weekday, month and year intervals keep their day number"]' },
        ],
      },
      {
        heading: 'Month-End, Leap-Day, and Short-Month Rules',
        blocks: [
          { type: 'p', text: 'Schedules that start on day 29, 30, or 31 run into months that do not have that day. The calculator lets you choose the behaviour instead of hiding it:' },
          {
            type: 'ul',
            items: [
              'Use the last day of the month — a 31st schedule lands on 28 February in a common year and 29 February in a leap year, then returns to the 31st.',
              'Skip that month — the schedule keeps the original day and only emits dates in months that actually have that day, so a 31st schedule pauses in February and returns in March.',
            ],
          },
          { type: 'note', text: 'Public holidays are not applied. If a generated date falls on a local holiday, shift it with the [Business Date Calculator](/calculators/business-date-calculator).' },
          { type: 'note', text: '[Image: recurring-short-month-rules.png | Alt: "Diagram showing a 31st-of-month schedule clamping to February and skipping February" | Caption: "When a month lacks day 29, 30, or 31, the schedule can clamp to month-end or skip that month"]' },
        ],
      },
      {
        heading: 'Worked Examples',
        blocks: [
          {
            type: 'table',
            headers: ['Scenario', 'Setting', 'What you get'],
            rows: [
              ['Rent due on the 31st, starting 31 January 2026', 'Months, interval 1, last-day rule', '31 Jan, 28 Feb, 31 Mar, 30 Apr, 31 May…'],
              ['Invoice every 14 days from 1 October 2026', 'Days, interval 14', '1 Oct, 15 Oct, 29 Oct, 12 Nov, 26 Nov…'],
              ['Every second Wednesday, 6 dates', 'Selected weekdays (Wed), start mid-week', 'Six Wednesday dates spaced two weeks apart'],
              ['Project check-in, 10 dates on weekdays', 'Selected weekdays Mon–Fri, count 10', 'Ten working dates, weekends skipped automatically'],
              ['Annual renewal every year from 15 June 2026', 'Years, interval 1', '15 Jun 2026, 15 Jun 2027, 15 Jun 2028…'],
            ],
          },
        ],
      },
      {
        heading: 'Exporting the Schedule: CSV and ICS',
        blocks: [
          { type: 'p', text: 'Once a schedule is generated, two downloads appear under the result:' },
          {
            type: 'ul',
            items: [
              'CSV — a simple two-column list of date and weekday that opens in any spreadsheet, useful for payroll sheets, content calendars, and audits.',
              'ICS — a standard iCalendar file with one all-day event per date. Import it into Google Calendar, Apple Calendar, Outlook, or virtually any calendar app, and the whole series arrives at once.',
            ],
          },
          { type: 'p', text: 'Files are built in your browser from the dates on screen. Nothing is uploaded, and the export contains only the schedule you generated.' },
        ],
      },
      {
        heading: 'Recurring Dates vs Adding the Same Number of Days',
        blocks: [
          { type: 'p', text: 'Adding the same number of days repeatedly is not the same as a calendar interval. A 30-day sequence starting 1 January steps through 30, 59, 90… and drifts against the months, while a monthly sequence stays on the same day number. Use the [Date Calculator](/calculators/date-calculator) when you need one future date, and this calculator when you need the whole series.' },
          { type: 'p', text: 'When the rule is defined in business days — for example, a review that is due 10 working days after filing — the [Business Date Calculator](/calculators/business-date-calculator) moves a single date correctly, and the [Working Days Calculator](/calculators/working-days) counts weekdays across a span.' },
        ],
      },
      {
        heading: 'Interval Semantics: What Every N Actually Means',
        blocks: [
          { type: 'p', text: 'Each interval counts from the first date rather than from the previous occurrence, and each unit behaves differently. An interval of days counts every calendar day, weekends included: every 14 days is always exactly 14 days apart, so the weekday of each occurrence never changes. Weeks behave the same way — every 2 weeks is 14 days — which is why a weekly pattern always keeps its weekday.' },
          { type: 'p', text: 'Months and years are calendar units, so their length follows the calendar: every 1 month means the same day number next month, subject to the short-month rules above, and every 1 year means the same date next year, with 29 February clamped in non-leap years. Day intervals and month intervals therefore drift apart — a 30-day sequence slides through the calendar, while a monthly sequence stays on the same day number.' },
          { type: 'p', text: 'All of this is date-only arithmetic: each occurrence is a whole calendar day from midnight to midnight. Clock changes for daylight saving do not shift a date-only schedule by an hour, and time zones stay irrelevant until a specific time of day is attached to the event. That is what keeps a generated series stable across the transitions that complicate timestamped schedules.' },
        ],
      },
      {
        heading: 'Selected-Weekday Schedules in Practice',
        blocks: [
          { type: 'p', text: 'A weekday rule answers a different question from an interval rule: instead of "every N days", it asks for every date that falls on one of the selected weekdays. Choose Monday and Thursday for a twice-weekly pattern, or Monday to Friday to build a working-days-only series that skips weekends automatically.' },
          { type: 'p', text: 'The interval field sets the spacing. An interval of 1 with a Wednesday rule emits every Wednesday; an interval of 2 keeps every second Wednesday, which is exactly 14 days apart and therefore always lands on a Wednesday again. Because every occurrence is anchored to the first date, a Wednesday-based series can never wander onto a Thursday — the weekday column on each row makes that easy to verify at a glance.' },
          { type: 'note', text: 'Weekday schedules still include public holidays: the rule knows about weekdays, not about national holidays. Shift individual dates with the [Business Date Calculator](/calculators/business-date-calculator).' },
        ],
      },
      {
        heading: 'Common Recurring-Date Mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Rebuilding the schedule from the previous occurrence instead of the first date. Chaining "plus one month" from a clamped 28 February takes you to 28 March and keeps you there; computing every date from 31 January returns you to the 31st as soon as the month has one.',
              'Using 30-day steps as a monthly rule. A 30-day sequence slides forward through the calendar and never matches a billing date anchored to the month.',
              'Forgetting the leap-day clamp. A 29 February anchor has a 29th only in leap years — decide up front whether those occurrences clamp to 28 February or are skipped.',
              'Assuming holidays are excluded. Day and weekday schedules still land on public holidays; adjust those dates separately.',
              'Letting a schedule run past its intended end. Set a stop date so the export cannot contain occurrences after the contract or project finishes.',
            ],
          },
        ],
      },
      {
        heading: 'Related Tools',
        blocks: [
          { type: 'p', text: 'Plan a single due date with the [Deadline Calculator](/calculators/deadline-calculator), see what remains until a fixed moment with the [Countdown Calculator](/time/countdown), and group a schedule into fiscal periods with the [Quarter Calculator](/calendar/quarter-calculator).' },
        ],
      },
    ],
    guideSlugs: ['add-subtract-days', 'date-calculations'],
    related: ['date-calculator', 'deadline-calculator', 'working-days', 'quarter-calculator'],
    faqs: [
      ['Does the schedule count the first date?', 'Yes. The first date you enter is occurrence one; every later date is spaced from it, not from the previous result.'],
      ['What happens to a monthly schedule on 29, 30, or 31 in a short month?', 'You choose: use the last day of that month, or skip the month and keep the original day for months that have it.'],
      ['Can I limit the schedule to a date range?', 'Yes. Set a stop date and no occurrence after it will be generated. Without a stop date the calculator generates the number of dates you asked for, up to 100.'],
      ['How do I get these dates into my calendar?', 'Generate the schedule and use the Download .ics button. The file imports into Google Calendar, Outlook, and Apple Calendar as all-day events.'],
      ['Does it account for public holidays?', 'No. Holidays vary by country and employer, so the calculator uses the standard calendar only. Adjust individual dates with the [Business Date Calculator](/calculators/business-date-calculator) when holidays matter.'],
      ['Is the ICS export a standard calendar format?', 'Yes. The file follows the iCalendar format defined by RFC 5545, the same standard used by Google Calendar, Apple Calendar, and Outlook. Each generated date becomes an all-day event, so the whole series imports in one step — and the file is built in your browser from the dates on screen.'],
      ['Do clock changes or time zones affect the schedule?', 'No. Every occurrence is a date running midnight to midnight, so daylight saving transitions — which move clock times, not calendar dates — leave the series unchanged. Time zones only matter once you attach a specific time of day to an event, which is a job for the [Time Zone Converter](/time/time-zone-converter).'],
      ['Can I generate a schedule of only weekdays?', 'Yes. Choose the "selected weekdays" rule and tick Monday through Friday. The generated series skips weekends automatically, though public holidays are still included — shift those individually with the [Business Date Calculator](/calculators/business-date-calculator).'],
    ],
    sources: [
      ['RFC 5545 — Internet Calendaring and Scheduling Core Object Specification (iCalendar)', 'https://www.rfc-editor.org/info/rfc5545'],
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['IANA — Time Zone Database', 'https://www.iana.org/time-zones'],
      ['NIST — Leap Seconds FAQs (leap years and leap seconds)', 'https://www.nist.gov/pml/time-and-frequency-division/leap-seconds-faqs'],
      ['NASA — Calendars and their History', 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html'],
      ['CalculatorMe — Recurring Date Calculator', 'https://calculatorme.org/recurring-date-calculator'],
    ],
  },
  'deadline-calculator': {
    answer: 'Work out a deadline in one of two directions: add a number of days to a start date to find the due date, or subtract days from a due date to find the latest start. Switch between calendar days and Monday-to-Friday business days for each direction.',
    intro: [
      'Deadline questions come in two shapes. Forward: a contract starts today and the work is due in 30 days — what date does that land on? Backward: the report must arrive by Friday — when is the latest safe day to begin? The Deadline Calculator answers both from the same screen, because the arithmetic is the mirror of itself and the conventions that matter — calendar days versus business days — are identical in each direction.',
      'Pick the direction, enter the anchor date and the number of days, and choose how the days are counted. The result shows the calculated date with its weekday, plus how many calendar days the span actually covers when business-day counting is used.',
    ],
    howTo: [
      'Choose the direction: forward (start date to deadline) or backward (deadline to latest start).',
      'Enter the date you know — the start date in forward mode, the due date in backward mode.',
      'Enter the number of days and choose calendar days or business days.',
      'Select "Calculate deadline" and read the date with its weekday.',
      'Add a buffer of a few days before relying on a tight answer — see the buffer section below.',
    ],
    sections: [
      { heading: 'Real-World Applications of a Deadline Calculator', blocks: [
        { type: 'p', text: 'A deadline calculator answers the two questions that matter when time is fixed: what date is the deadline, and how long is left to meet it.' },
        { type: 'h3', text: 'Legal and Financial' },
        { type: 'ul', items: [
          'Finding the filing date 30 days after a notice is served.',
          'Setting a payment date 45 days from an invoice issued on 12 March 2026.',
          'Tracking a warranty that ends 24 months after purchase.',
        ] },
        { type: 'h3', text: 'Projects and Personal' },
        { type: 'ul', items: [
          'Projecting a project milestone 60 working days from kickoff.',
          'Counting down the days left before a visa or passport expires.',
        ] },
        { type: 'note', text: '[Image: deadline-calculator-applications.png | Alt: "A deadline marked on a calendar with days remaining counted backward" | Caption: "Forward and reverse planning answer different questions"]' },
      ] },
      { heading: 'International Considerations', blocks: [
        { type: 'p', text: 'Deadlines are legal and contractual, so the counting convention and the calendar must match the jurisdiction.' },
        { type: 'ul', items: [
          'Business-day deadlines depend on local weekends and public holidays.',
          'Filing deadlines often specify a time zone, and a late-evening upload can miss the date elsewhere.',
          'Some jurisdictions count the start day and others do not, which shifts the deadline by one day.',
          'Numeric date formats differ, so a deadline written 03/04/2026 can be misread across borders.',
        ] },
        { type: 'p', text: 'According to ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), deadlines that include a time should also state a zone, so the exact instant is unambiguous.' },
      ] },
      {
        heading: 'Forward vs Reverse Deadline Planning',
        blocks: [
          {
            type: 'table',
            headers: ['Direction', 'You know', 'You get'],
            rows: [
              ['Forward', 'The start date and the duration', 'The deadline the duration lands on'],
              ['Backward', 'The deadline and the duration', 'The latest date the work can start'],
            ],
          },
          { type: 'p', text: 'Both directions use the same calendar arithmetic; only the sign changes. If a rule says something is due "30 days after service", that is forward mode. "Filed no later than 30 days before the hearing" is backward mode.' },
          { type: 'note', text: '[Image: deadline-forward-vs-backward.png | Alt: "Diagram showing forward planning from a start date and backward planning from a due date" | Caption: "Forward mode finds the due date; backward mode finds the latest start date"]' },
        ],
      },
      {
        heading: 'Calendar Days vs Business Days',
        blocks: [
          { type: 'p', text: 'Calendar days include every day — weekends and holidays alike. Business days count Monday through Friday only. The difference is usually one or two days per weekend crossed, and it decides whether a Friday deadline becomes a Friday or the following Monday.' },
          {
            type: 'table',
            headers: ['Anchor', 'Duration', 'Calendar result', 'Business result'],
            rows: [
              ['Friday 2 October 2026', '5 days', 'Wednesday 7 October 2026', 'Friday 9 October 2026'],
              ['Friday 2 October 2026', '10 days', 'Monday 12 October 2026', 'Friday 16 October 2026'],
              ['Monday 5 October 2026', '7 days', 'Monday 12 October 2026', 'Wednesday 14 October 2026'],
            ],
          },
          { type: 'note', text: 'Business-day mode counts Monday to Friday. Statutory holidays are not subtracted, because holiday calendars differ by country and employer. For a deadline that must clear a holiday list, count holidays manually or check with the responsible authority.' },
          { type: 'note', text: '[Image: deadline-calendar-vs-business-days.png | Alt: "Comparison of calendar-day and business-day deadline results across a weekend" | Caption: "Business-day counting skips weekends, so the same duration lands later than a calendar-day count"]' },
        ],
      },
      {
        heading: 'How to Work Backward From a Due Date',
        blocks: [
          {
            type: 'ol',
            items: [
              'Switch the direction to backward and enter the due date.',
              'Enter the number of days the rule allows for the work.',
              'Choose calendar days or business days to match the rule exactly.',
              'Read the latest start date — then treat it as a floor, not a plan, and begin earlier if you can.',
              'Repeat with a smaller duration to model a partial schedule if the work has internal milestones.',
            ],
          },
          { type: 'p', text: 'Backward mode is the practical answer to "when should I start?". Project teams often run the calculation twice: once at the full duration to find the absolute latest start, and once with a safety margin to find the working target.' },
        ],
      },
      {
        heading: 'Worked Examples',
        blocks: [
          {
            type: 'table',
            headers: ['Question', 'Mode', 'Result'],
            rows: [
              ['30 calendar days from 1 October 2026', 'Forward, calendar', '31 October 2026 (Saturday)'],
              ['10 business days from 1 October 2026', 'Forward, business', '15 October 2026 (Thursday)'],
              ['Report due 25 December 2026, needs 20 calendar days', 'Backward, calendar', 'Start by 5 December 2026 (Saturday)'],
              ['Invoice due Friday 30 October 2026, 5 business days of work', 'Backward, business', 'Start by Friday 23 October 2026'],
              ['Review due in 3 weeks from today', 'Forward, calendar (21 days)', 'Same weekday, three weeks later'],
            ],
          },
        ],
      },
      {
        heading: 'Step-by-Step: Planning in Both Directions',
        blocks: [
          { type: 'h3', text: 'Forward: start 1 October 2026, 10 business days to deliver' },
          {
            type: 'ol',
            items: [
              'Set the direction to forward and enter Thursday 1 October 2026 as the start date.',
              'Enter 10 and choose business days. The count skips Saturday and Sunday, so Friday 2 October is day 1.',
              'Monday 5 October through Friday 9 October adds days 2 to 6; the following Monday to Thursday adds days 7 to 10.',
              'The deadline is Thursday 15 October 2026 — already a working day, so no rolling is needed.',
            ],
          },
          { type: 'p', text: 'Run the same span in calendar mode and it lands on Sunday 11 October 2026 — four days earlier than the business-day answer, because calendar counting never skips the two weekends inside the span.' },
          { type: 'h3', text: 'Backward: report due Friday 30 October 2026, 15 business days of work' },
          {
            type: 'ol',
            items: [
              'Set the direction to backward and enter the due date, Friday 30 October 2026.',
              'Enter 15 and choose business days, then count backwards over weekdays only: Thursday 29 October is day 1.',
              'Days 2 to 5 walk back to Friday 23 October, days 6 to 10 continue to Friday 16 October, and the last five reach Friday 9 October 2026.',
              'Treat Friday 9 October as the latest date the work can begin, not the date to begin it.',
            ],
          },
          { type: 'p', text: 'The mirror check confirms both directions agree: start forward from Friday 9 October with the same 15 business days and you land back on Friday 30 October. Project teams usually run the calculation twice — once at full duration for the absolute latest start, and once with a safety margin for the working target.' },
        ],
      },
      {
        heading: 'When the Result Lands on a Weekend or Month End',
        blocks: [
          { type: 'p', text: 'In calendar mode the calculator does not move a date that falls on a Saturday or Sunday — it reports it as it is, weekday included, so you can see the problem immediately. Whether a real deadline then rolls forward to the next working day, rolls back to the previous one, or simply stands is decided by the wording of the rule or by local practice, not by arithmetic. Business-day mode sidesteps the question: counting only Monday to Friday can never produce a weekend date.' },
          { type: 'p', text: 'Month ends behave differently again. A 30-day count from 1 October 2026 ends on Saturday 31 October, and a count running from a 31-day month into a shorter one lands on that month\'s last day — there is no 31 February. If a rule says "by the end of the month", calculate the last day of that month explicitly rather than adding 30 days to the start.' },
          { type: 'p', text: 'Project schedules add two conventions of their own. Work normally starts the working day after its predecessor finishes, and plans carry float — slack between the calculated date and the date the team targets — so the calculator answer is the latest acceptable date rather than the goal. All-day deadlines are midnight-to-midnight; a cut-off such as "5 pm on the due date" is a time-of-day convention this tool does not apply.' },
        ],
      },
      {
        heading: 'Buffers and Why They Matter',
        blocks: [
          { type: 'p', text: 'A calculation that lands exactly on the due date has no margin for a failed upload, a public holiday, or a day of illness. Add a buffer: calculate the true deadline first, then run the same inputs again with two or three extra days and use the earlier answer as your target.' },
          { type: 'p', text: 'Buffers are especially important in backward mode, where the result is a latest-possible start. The latest possible date is rarely the sensible date.' },
          { type: 'note', text: '[Image: deadline-buffer-planning.png | Alt: "Timeline showing a calculated latest start, a buffered working start, and the due date" | Caption: "A buffer moves the working start earlier than the calculated latest start"]' },
        ],
      },
      {
        heading: 'Common Deadline Mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Counting the start day as day one, which makes the deadline one day early. The convention here is start day = day zero, so 10 days from 1 October 2026 lands on 11 October, not 10 October.',
              'Assuming public holidays are removed. Business-day mode counts Monday to Friday only — no holiday list is applied, because holidays differ by country, state, and employer. Check the calendar that applies to your rule.',
              'Mixing 30 days with one month. They agree only when the start month happens to have 30 days left in it.',
              'Ignoring the weekday of a calendar-mode result. A Saturday deadline may be unusable; the result line shows the weekday so you can catch it before it matters.',
              'Starting exactly on the latest start date. The backward answer is an outer limit — build in a buffer before you rely on it.',
              'Forgetting the year change. A deadline counted from December often lands in January, and any rule spanning a year must handle 29 February.',
            ],
          },
        ],
      },
      {
        heading: 'Deadline, Countdown, and Days Between',
        blocks: [
          { type: 'p', text: 'Three related tools answer nearby questions. This calculator computes a deadline date from a duration. The [Countdown Calculator](/time/countdown) shows how much time is left until a date you already know. [Days Between Dates](/calculators/days-between-dates) measures the gap between two existing dates. For a one-step move in either direction without buffers or business-day rules, use the [Date Calculator](/calculators/date-calculator).' },
        ],
      },
      {
        heading: 'Related Tools',
        blocks: [
          { type: 'p', text: 'Move single dates with the [Date Calculator](/calculators/date-calculator), count weekdays across the planning window with the [Working Days Calculator](/calculators/working-days), and build recurring due dates with the [Recurring Date Calculator](/calculators/recurring-date-calculator).' },
        ],
      },
    ],
    guideSlugs: ['date-calculations', 'add-subtract-days'],
    related: ['business-date-calculator', 'recurring-date-calculator', 'days-calculator', 'working-days'],
    faqs: [
      ['How do I calculate a deadline 45 days after 12 March 2026?', '6 April 2026. March contributes 19 days from 13 March to 31 March, and April contributes 26 days, for 45 in total. If the deadline is measured in working days, remove weekends and public holidays first, which returns a later calendar date. State whether the start date is included before comparing with another tool.'],
      ['Is a deadline calculator the same as adding days to a date?', 'Forward mode is exactly that: start date plus a duration. The extra value is backward mode, business-day counting, and the visible weekday on the result, all of which matter for planning.'],
      ['Do business days include Saturday and Sunday?', 'No. Business-day mode counts Monday through Friday only. Public holidays are not removed because holiday calendars differ by region and employer.'],
      ['What if the rule says "within 30 days of receipt"?', 'Treat receipt day as day zero and use forward mode with 30 calendar days. If the rule counts the receipt day itself, subtract one day from the result and check with the responsible authority for legal matters.'],
      ['Should I start exactly on the latest start date the calculator gives?', 'No. The backward result is an outer limit. Work backward from it with a buffer so a single setback does not push you past the due date.'],
      ['How do I plan a deadline that repeats?', 'For monthly billing, reviews, or renewals, generate the whole series with the [Recurring Date Calculator](/calculators/recurring-date-calculator) and use this calculator for each individual due date that needs a buffer.'],
      ['Does the count include the start date?', 'No. The start date is day zero: 10 days from Thursday 1 October 2026 lands on 11 October, not 10 October. If a rule or statute counts the receipt day itself as day one, the effective deadline moves one day earlier — check the wording of the rule for legal matters.'],
      ['What happens if the deadline lands on a weekend or holiday?', 'In calendar mode the date is reported as it falls, with its weekday, so a Saturday result is visible immediately; whether it then rolls forward to Monday depends on the rule. Business-day mode never produces a weekend date. Public holidays are not removed in either mode, so verify them against the calendar that applies to you.'],
    ],
    sources: [
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['IANA — Time Zone Database', 'https://www.iana.org/time-zones'],
      ['NIST — What Time is It? FAQs', 'https://www.nist.gov/pml/time-and-frequency-division/what-time-it-faqs'],
      ['Royal Museums Greenwich — What is Greenwich Mean Time?', 'https://www.rmg.co.uk/stories/time/greenwich-mean-time-gmt'],
      ['NASA — Calendars and their History', 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html'],
      ['CalculatorMe — Deadline Calculator', 'https://calculatorme.org/deadline-calculator'],
    ],
  },
  'date-format-converter': {
    answer: 'Convert any readable date into every common format at once: ISO 8601, US month-first, European day-first, compact, long form, and weekday variants. Ambiguous numeric dates are flagged instead of guessed — you choose whether 04/05/2026 means 4 May or 5 April.',
    intro: [
      'Dates are written differently almost everywhere. The same day can be 2026-04-05, 04/05/2026, 05/04/2026, or "April 5, 2026", and the slash formats disagree about which number is the month. That disagreement is not cosmetic: reading a date the wrong way can move a deadline by weeks or swap two people\'s event dates.',
      'Type or paste a date in almost any common layout — ISO, slash-separated, dotted, a written month name, or the compact eight-digit form — then pick the day/month order when the numbers alone cannot settle it. The converter returns the resolved date with its weekday and every standard representation of it, ready to copy into a form, an import, or a document.',
    ],
    howTo: [
      'Enter the date in any layout you have — for example 2026-04-05, 05/04/2026, or May 5 2026.',
      'If the numbers are ambiguous (both parts 12 or smaller), choose the correct order: day first for European dates, month first for US dates.',
      'Select "Convert date".',
      'Copy the format you need from the results table — ISO 8601 is the safe default for systems and files.',
    ],
    sections: [
      { heading: 'Real-World Applications of Date Format Conversion', blocks: [
        { type: 'p', text: 'Reformatting a date is a small step that prevents large errors when data crosses systems, borders or people.' },
        { type: 'h3', text: 'Data and Software' },
        { type: 'ul', items: [
          'Converting a spreadsheet column from local dates to ISO 8601 before an import.',
          'Normalizing timestamps returned by an API so they sort correctly in a database.',
          'Turning a human-written date in a log file into a machine-parsable value.',
        ] },
        { type: 'h3', text: 'Documents and Communication' },
        { type: 'ul', items: [
          'Rewriting 03/04/2026 as 3 April 2026 in a contract so no reader can misread it.',
          'Converting a US-style date on an invoice for a European supplier.',
        ] },
        { type: 'note', text: '[Image: date-format-converter-applications.png | Alt: "The same date shown in ISO, US and European formats" | Caption: "One date, several written forms"]' },
      ] },
      { heading: 'Detailed Worked Examples', blocks: [
        { type: 'p', text: 'These examples use real values so the conversion can be checked by hand.' },
        { type: 'h3', text: 'Example 1: An ambiguous numeric date' },
        { type: 'p', text: 'Input: 03/04/2026 in a UK document | Interpretation: day-month-year, so 3 April 2026 | ISO output: 2026-04-03 | Why it matters: a US reader would see 4 March 2026, so the ISO form removes the ambiguity.' },
        { type: 'h3', text: 'Example 2: A US date in a database' },
        { type: 'p', text: 'Input: 12/31/2026 | Interpretation: month-day-year, so 31 December 2026 | ISO output: 2026-12-31 | Check: the month field is 12 and the day field is 31, both valid in December.' },
        { type: 'h3', text: 'Example 3: A timestamp with an offset' },
        { type: 'p', text: 'Input: 2026-04-03 14:30 +02:00 | Meaning: 14:30 local time two hours ahead of UTC | UTC output: 2026-04-03T12:30:00Z | Use: store the UTC instant and keep the offset if the local reading matters.' },
        { type: 'note', text: '[Image: date-format-converter-examples.png | Alt: "Three worked conversions between local and ISO date formats" | Caption: "Convert the order and the time zone together"]' },
      ] },
      { heading: 'International Considerations', blocks: [
        { type: 'p', text: 'Date formats are one of the clearest examples of a convention that changes at a border, so the correct conversion depends on the reader.' },
        { type: 'ul', items: [
          'Most of the world writes day-month-year; the United States writes month-day-year; ISO 8601 writes year-month-day.',
          'A 12-hour clock with AM and PM is common in the United States, while most other regions use a 24-hour clock.',
          'Decimal separators and date separators vary, so parsing must follow the stated locale.',
          'Timestamps should carry a UTC offset or a named zone to be unambiguous.',
        ] },
        { type: 'p', text: 'According to ISO 8601 (https://www.iso.org/iso-8601-date-and-time-format.html), the year-first order and 24-hour time are the international defaults for data exchange.' },
      ] },
      {
        heading: 'Why Numeric Dates Are Ambiguous',
        blocks: [
          { type: 'p', text: 'In 03/04/2026, is the month March and the day 4th, or is the day the 3rd of April? Both readings are valid somewhere in the world. The US writes month first; most of Europe and much of Asia, Africa, and Latin America write day first; ISO 8601 puts the year first and removes the question entirely.' },
          { type: 'note', text: 'The converter never guesses when both readings are possible. Auto-detect resolves dates it can prove — like 13/04/2026, which can only be day-first — and asks you to pick an order for the rest.' },
          { type: 'note', text: '[Image: ambiguous-date-order.png | Alt: "Diagram showing 03/04/2026 read as 4 March in US order and 3 April in European order" | Caption: "When both parts are 12 or smaller, the day/month order decides the date"]' },
        ],
      },
      {
        heading: 'ISO 8601 and Why Systems Prefer It',
        blocks: [
          { type: 'p', text: 'ISO 8601 writes dates as YYYY-MM-DD: 2026-04-05. Sorting strings in ISO order matches sorting them chronologically, the year comes first so decades are never confused, and there is no day/month ambiguity. Databases, APIs, configuration files, and filenames all benefit from it.' },
          { type: 'p', text: 'The compact variant (20260405) follows the same year-month-day order and is common in file naming and batch identifiers.' },
          { type: 'note', text: '[Image: iso-8601-format-anatomy.png | Alt: "Diagram labelling the year, month and day parts of an ISO 8601 date" | Caption: "ISO 8601 orders the date year-month-day, so text sorting matches chronological sorting"]' },
        ],
      },
      {
        heading: 'US vs European Order at a Glance',
        blocks: [
          {
            type: 'table',
            headers: ['Format', 'Pattern', 'Example (5 April 2026)', 'Example (4 May 2026)'],
            rows: [
              ['US (month first)', 'MM/DD/YYYY', '04/05/2026', '05/04/2026'],
              ['European (day first)', 'DD/MM/YYYY', '05/04/2026', '04/05/2026'],
              ['ISO 8601', 'YYYY-MM-DD', '2026-04-05', '2026-05-04'],
              ['Long form', 'D Month YYYY', '5 April 2026', '4 May 2026'],
            ],
          },
          { type: 'p', text: 'Notice that the two slash formats swap each other\'s strings — which is exactly why a date exported from one region and imported into another can silently shift by weeks.' },
        ],
      },
      {
        heading: 'How the Converter Works',
        blocks: [
          {
            type: 'ol',
            items: [
              'The input is matched against known layouts: ISO and compact first, then numeric with separators, then written month names.',
              'ISO and unambiguous inputs are accepted immediately, whatever order is selected.',
              'For numeric dates where both parts are 12 or smaller, the calculator checks your chosen order — day first, month first, auto-detect, or ISO only.',
              'The resolved date is validated against the real calendar, so 31 February is rejected rather than rolled into March.',
              'Every supported representation of the resolved date is produced from that single validated date.',
            ],
          },
        ],
      },
      {
        heading: 'Choosing a Format for Your Audience',
        blocks: [
          { type: 'p', text: 'Use ISO 8601 in systems, filenames, logs, and anywhere dates are sorted or parsed. Use the local convention of your audience for prose and forms — and if a document crosses borders, write the month name instead of the number. The [Date and Time Formats guide](/guides/date-time-formats) explains the trade-offs in more depth.' },
          { type: 'p', text: 'Converted dates are often inputs to another calculation. Feed the resolved date into the [Date Calculator](/calculators/date-calculator) or [Days Between Dates](/calculators/days-between-dates) once you know what it means.' },
        ],
      },
      {
        heading: 'Dates and Times Together: ISO 8601 and RFC 3339',
        blocks: [
          { type: 'p', text: 'When a date carries a time, ISO 8601 joins the two with a capital T: 2026-11-04T09:30:00. A zone marker then fixes the instant — Z for UTC, or an offset such as +01:00 for local time — so 2026-11-04T09:30:00Z and 2026-11-04T10:30:00+01:00 describe the same moment in two different local readings.' },
          { type: 'p', text: 'RFC 3339, the Internet Engineering Task Force profile of ISO 8601, is the form you meet in APIs, logs, and JSON payloads. It narrows ISO 8601 to one complete, unambiguous layout — four-digit year, full date, 24-hour clock, and a mandatory zone — so two programs can never disagree about what a timestamp means. Calendar files follow the same philosophy: RFC 5545 stores an all-day date in the basic ISO form without separators, for example 20261104 for 4 November 2026.' },
          { type: 'p', text: 'This converter works on the date portion of any of those layouts. To move a full timestamp between zones, use the [Time Zone Converter](/time/time-zone-converter) — it applies the offset arithmetic that a date-only tool deliberately skips.' },
        ],
      },
      {
        heading: 'Format Comparison: Which Layout to Use Where',
        blocks: [
          { type: 'p', text: 'Written-month forms — 4 November 2026 or November 4, 2026 — are the safest for human readers, because there is no pair of numbers to misread. The numeric forms are compact, which is exactly what makes them risky across borders.' },
          {
            type: 'table',
            headers: ['Format', 'Pattern', 'Example (4 November 2026)', 'Best used for', 'Risk'],
            rows: [
              ['ISO 8601 extended', 'YYYY-MM-DD', '2026-11-04', 'Databases, APIs, filenames, sorting', 'Low — year first, no ambiguity'],
              ['ISO 8601 basic', 'YYYYMMDD', '20261104', 'File names, batch IDs, calendar files', 'Low — harder for humans to scan'],
              ['US month first', 'MM/DD/YYYY', '11/04/2026', 'US forms and correspondence', 'High outside the US'],
              ['European day first', 'DD/MM/YYYY', '04/11/2026', 'UK, EU and most other forms', 'High outside those regions'],
              ['Written month', 'D Month YYYY', '4 November 2026', 'Contracts, cross-border documents', 'Low — unambiguous in that language'],
            ],
          },
          { type: 'p', text: 'Sorting is the quiet advantage of ISO: the year comes first and every field is fixed width, so plain text sorting of ISO dates is already chronological. Lexicographic sorting of 11/04/2026 and 04/11/2026 mixes them up completely, which is why exports and filenames are safer in YYYY-MM-DD.' },
          { type: 'note', text: '[Image: date-format-comparison-table.png | Alt: "Chart comparing ISO, US, European and written-month date formats with risk levels" | Caption: "ISO and written-month forms avoid the day/month ambiguity of slash-separated dates"]' },
        ],
      },
      {
        heading: 'Common Date Data-Entry and Import Mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Reading a slashed date in the wrong order. 03/04/2026 is 4 March to a US reader and 3 April to most others — a 30-day error that no validation catches.',
              'Letting a spreadsheet guess the layout. Importing 04.05.2026 into a workbook set to a US locale stores 4 May; format the column as text, or export ISO, before importing.',
              'Two-digit years. 01/02/03 can be read as 2001, 2002, or 2003 depending on the system\'s pivot year. Four-digit years remove the question entirely.',
              'Accepting rolled-over dates. Some tools silently turn 2026-02-30 into 2 March; this converter rejects the input instead, so a typo surfaces immediately.',
              'Assuming a filename sorts chronologically. report-4-5-2026.txt does not order by date; report-2026-05-04.txt does.',
            ],
          },
        ],
      },
      {
        heading: 'Related Tools',
        blocks: [
          { type: 'p', text: 'Check the weekday of the resolved date with the [Day of the Week Calculator](/calendar/day-of-week), move it by a duration with the [Date Calculator](/calculators/date-calculator), and see which ordinal day of the year it is with the [Day of Year Calculator](/calendar/day-of-year).' },
        ],
      },
    ],
    guideSlugs: ['date-time-formats', 'calendar-systems'],
    related: ['day-of-week', 'date-calculator', 'day-of-year'],
    faqs: [
      ['Which date format should I use in a spreadsheet or database?', 'ISO 8601 (YYYY-MM-DD). It sorts correctly as text, removes day/month ambiguity, and is understood by virtually every system.'],
      ['How do I know if 04/05/2026 is April 5th or May 4th?', 'You cannot tell from the numbers alone. Select day-first or month-first to match how the date was written, or ask the source. The converter flags the ambiguity instead of guessing.'],
      ['Can the converter read dates like "3 Oct 2026" or "October 3, 2026"?', 'Yes. Written month names are unambiguous, so they are accepted directly in either day-first or month-first phrasing.'],
      ['Does it accept times too?', 'No. This tool converts date layouts only. For date and time values across zones, use the [Time Zone Converter](/time/time-zone-converter).'],
      ['Why does my imported date keep shifting by months?', 'The file was probably written day-first and read month-first, or the reverse. Re-export in ISO 8601 and the shifts stop.'],
      ['Why do databases and filenames prefer YYYY-MM-DD?', 'Because it is the only common layout where text order matches chronological order: the year leads and every component is fixed width, so sorting strings sorts dates. It is also the ISO 8601 standard form, so any system that parses it knows exactly what it received — no day/month guessing, no locale settings.'],
      ['What is the difference between ISO 8601 and RFC 3339?', 'ISO 8601 is the international standard covering dates, times, and intervals in many representations. RFC 3339 is the IETF profile that selects one of them for Internet protocols: a complete date, a capital T, a 24-hour time, and a mandatory Z or numeric offset. If you store API timestamps, RFC 3339 is the form to write.'],
      ['How should I write a date in an international email or contract?', 'Write the month as a word — 4 November 2026 or November 4, 2026 — or use ISO 8601 (2026-11-04). Avoid all-numeric slash dates when the reader may be in a different region. If you must use numbers, add the month name in parentheses the first time.'],
    ],
    sources: [
      ['ISO — ISO 8601 date and time format', 'https://www.iso.org/iso-8601-date-and-time-format.html'],
      ['RFC 3339 — Date and Time on the Internet: Timestamps', 'https://www.rfc-editor.org/info/rfc3339'],
      ['RFC 5545 — Internet Calendaring and Scheduling Core Object Specification (iCalendar)', 'https://www.rfc-editor.org/info/rfc5545'],
      ['NIST — Time and Frequency Division', 'https://www.nist.gov/pml/time-and-frequency-division'],
      ['Unicode CLDR — Date and Time Patterns', 'https://cldr.unicode.org/'],
      ['IANA — Time Zone Database', 'https://www.iana.org/time-zones'],
    ],
  },
}

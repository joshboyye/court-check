# Court Check 🎾

A single-page React feedback tracker by Joshua Wang. I enjoy playing tennis in Queens or Manhattan, so I personalized this project around the experience of playing on a tennis court.

Players choose **Love it**, **It’s okay**, or **Needs work**. The scoreboard updates immediately with response counts, category percentages, total responses, the love-it rate, and an average rating out of 3. Tied leading reactions are supported. Reset clears every count and brings back the empty message.

Votes are for the current browser session and reset when the page reloads. There is no backend, shared poll, or collection of personal data. Each click is a response, so a person can submit more than one response.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL Vite prints. To check the finished project:

```sh
npm test
npm run build
npm run preview
```

## Assignment requirements

| Requirement | Implementation |
| --- | --- |
| Personalized tracker | Tennis court feedback inspired by my interest in tennis |
| Multiple components | `App`, `Button`, `Statistics`, `StatisticLine`, and `CourtIllustration` |
| Parent `useState` for three categories | `love`, `okay`, and `improve` in `src/App.jsx` |
| Pass counts through props | `App` passes counts to `Statistics`, which passes individual values to `StatisticLine` |
| Parent event handlers | `incrementLove`, `incrementOkay`, and `incrementImprove` are declared in `App` |
| Stateless buttons | `Button` receives `handleClick` and `text` props; it owns no state |
| Conditional rendering | `Statistics` returns “No data collected yet” when the total is zero |

## Calculations

- Total = love + okay + improve
- Category percentage = category count / total × 100
- Love-it rate = love / total × 100
- Average rating = (love × 3 + okay × 2 + improve × 1) / total

Percentages are rounded for display; the underlying counts determine every calculation. The zero-response branch prevents division by zero.

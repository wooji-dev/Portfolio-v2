import type { Demo } from "./caseStudies";
import type codeEvidence from "./codeEvidence.json";

export const codeLabels: Record<keyof typeof codeEvidence, string> = {
  "pocket-refresh": "Refreshing account data after order acceptance",
  "pocket-fill": "Checking the order again after a fill notification",
  "pocket-retry": "Retry policies for reads and transactions",
  "pocket-money": "Decimal calculations and display rules",
  "pocket-cma": "Checking authentication before looking up accounts",
  "sol-order": "Checking available funds and saving a pending order",
  "sol-candle": "Combining 30-minute bars into hourly bars",
  "sol-worker": "Unsubscribing when the last tab stops listening",
  "ai-ingest": "Looking up known errors and queuing new ones",
  "ai-async": "Tracking in-flight requests and handling a full queue",
  "ai-mapper": "Copying the configured ObjectMapper",
  "ai-scenario": "Inserting test events with historical timestamps",
  "figma-node": "Extracting text with its source node ID",
  "figma-log": "Writing diagnostic logs to stderr",
  "solv-code": "Limiting the number of grading checks",
  "solv-stream": "Sending tool start and completion events",
  "solv-deploy": "Deployment hooks for installation and startup",
  "pay-print": "Opening the print view and handling blocked pop-ups",
};

export const galleries: Record<string, { title: string; alt: string }[]> = {
  aiops: [
    {
      title: "Operations dashboard",
      alt: "The AIOps dashboard shows error severity and the evidence behind each anomaly.",
    },
    {
      title: "Unknown error codes",
      alt: "Dify workflow for classifying log entries missing from the error dictionary.",
    },
    {
      title: "Anomaly detection",
      alt: "Dify workflow for analyzing spikes and recurring errors in recent logs.",
    },
  ],
  solmate: [
    {
      title: "Stock chart and live quotes",
      alt: "Price history, current bids and asks, and the order form on the SOLMate trading screen.",
    },
    {
      title: "Mobile trading journal",
      alt: "Mobile view of journal entries for simulated trades.",
    },
    {
      title: "Sharing market data across tabs",
      alt: "Multiple browser tabs use a SharedWorker to share a market data connection.",
    },
  ],
  mcp: [
    {
      title: "Design automation",
      alt: "The MCP server reads Figma design data and passes it to a development tool for code generation.",
    },
  ],
  solvps: [
    {
      title: "Team activity and study plan",
      alt: "The team dashboard shows activity rankings, a study roadmap and solutions side by side.",
    },
  ],
};
const demos: Record<string, Record<string, Pick<Demo, "title" | "caption">>> = {
  pocketstock: {
    home: {
      title: "Home and savings",
      caption:
        "The home screen lists spare change and points. Sliding the collection button to the right displays a confirmation, updates the CMA balance and resets the available amounts to zero.",
    },
    trading: {
      title: "Fractional investing",
      caption:
        "Selecting puzzle pieces sets the order amount. Tapping Buy displays a fractional order confirmation. The puzzle fills as the user collects pieces.",
    },
    portfolio: {
      title: "Holdings",
      caption:
        "The user chooses to convert accumulated fractions into a whole share. The puzzle pieces form the stock’s logo. After confirmation, the screen shows the holding and the remaining pieces.",
    },
    rebalancing: {
      title: "Rebalancing",
      caption:
        "The user splits maturing funds between a deposit and dividend stocks, selects stocks and amounts, then chooses how to reinvest dividends and renew the deposit.",
    },
  },
  solmate: {
    trading: {
      title: "Practice trading",
      caption:
        "Choosing a stock opens its price chart and order book. The user enters a price, quantity and reason for the trade, then reviews filled orders in the trading journal. I worked with teammates on order processing and the SharedWorker.",
    },
    login: {
      title: "Sign in and out",
      caption:
        "Signing in with an email and password opens the dashboard with the account summary. Selecting Sign out opens a confirmation dialog. I built the authentication API for this flow.",
    },
    signup: {
      title: "Registration",
      caption:
        "The registration form checks whether the email address and nickname are available. After setting a password and completing registration, the user returns to sign-in.",
    },
    account: {
      title: "Account and profile",
      caption:
        "The account view displays an allocation chart and a list of holdings. The profile shows journal entries and an edit dialog for changing the nickname.",
    },
    mentoring: {
      title: "Mentoring",
      caption:
        "The mentor’s portfolio shows holdings and their weights. In the journal, participants read the reason for a trade and discuss it in the comments.",
    },
    members: {
      title: "Members",
      caption:
        "The user searches for a participant by name, opens the matching profile and switches between the portfolio and trading journal tabs.",
    },
    notifications: {
      title: "Notifications",
      caption:
        "Selecting Notifications in the sidebar opens a list of recent alerts. Switching category tabs filters the list to the chosen type.",
    },
    onboarding: {
      title: "Getting started",
      caption:
        "The tour highlights the account summary and explains it in a pop-up. The user reviews the guide, browses the list of stocks and opens an order form.",
    },
  },
};
export function translateDemos(id: string, clips?: Demo[]) {
  return clips?.map((clip) => ({ ...clip, ...demos[id]?.[clip.id] }));
}

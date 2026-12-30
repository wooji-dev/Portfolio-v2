import type { CaseStudy } from "./storyTypes";

type StoryText = Pick<
  CaseStudy,
  | "summary"
  | "team"
  | "role"
  | "audience"
  | "status"
  | "operation"
  | "users"
  | "result"
  | "resultContext"
  | "background"
  | "usage"
  | "contributions"
  | "choices"
  | "cases"
  | "outcomes"
  | "learning"
>;

export const englishStories: Record<string, StoryText> = {
  pocketstock: {
    summary:
      "A mobile app that turns spare change from card purchases and reward points into fractional shares.",
    team: "4 people",
    role: "Project coordination, all front-end development, and membership and transaction authentication APIs",
    audience:
      "People who want to invest small amounts of spare change and points",
    status: "Academy team project",
    operation: "Presented at the final showcase",
    users: "",
    result: "Top team award at the 7th Pro Digital Academy showcase",
    resultContext: "",
    background:
      "Small amounts of change and unused reward points can be hard to invest. Our team built a way to pool them and buy part of a share.",
    usage:
      "Check your available funds, choose a stock and enter an amount or quantity. Verify your account password, submit the order and track its status and your holdings.",
    learning:
      "I learned to check what a server response actually confirms before changing a financial screen. An order can be pending, and a missing user ID tells us nothing about whether an account exists.",
    contributions: [
      {
        title: "Project coordination and front end",
        description:
          "I managed scope and scheduling and built the front end, including the order flow, transaction status and holdings views.",
      },
      {
        title: "Membership and authentication",
        description:
          "I built registration, sign-in and account password APIs. Five consecutive incorrect attempts lock the password. Users can unlock it through SMS verification.",
      },
      {
        title: "Transaction verification",
        description:
          "I stored verification results in Redis, with an option to stay verified for 30 minutes. A teammate checked the result during a transaction and consumed one-time authorizations.",
      },
    ],
    choices: [
      {
        technology: "TanStack Query and Zustand",
        reason:
          "I used TanStack Query to refresh balances and orders from the server. Zustand tracked temporary UI state, including pending orders.",
      },
      {
        technology: "decimal.js",
        reason:
          "Shared decimal arithmetic kept currency and fee calculations consistent across screens.",
      },
      {
        technology: "Redis",
        reason:
          "Expiring keys let verification end automatically after the selected period.",
      },
    ],
    cases: [
      {
        title: "Updating the screen as an order fills",
        kind: "설계와 구현",
        evidence: ["pocket-refresh", "pocket-fill"],
        problem:
          "An accepted order can still be pending. Updating holdings immediately could show shares the user had yet to receive.",
        investigation: [
          "I compared the order response with fill notifications and checked which account data changed at each step.",
        ],
        decision: [
          "I separated updates after submission from updates that require a confirmed fill.",
        ],
        implementation: [
          "After acceptance, I refreshed transactions, the cash management account (CMA) and open orders.",
          "On a fill notification, I matched the order ID and fetched the latest status. I kept checking pending orders and refreshed holdings once the fill was confirmed.",
        ],
        comparison: [
          {
            label: "Acceptance",
            before: "Shares might appear too soon.",
            after: "Refresh available cash and pending orders.",
          },
          {
            label: "Fill",
            before: "A notification may arrive before the latest order state.",
            after:
              "Check the matching order and clear the pending state once final.",
          },
        ],
        validation: {
          results: [
            "I checked which data the app fetched after acceptance and which it fetched after a fill.",
          ],
          limit:
            "The demo covers the implemented flow. It does not measure how often notifications arrive late.",
          basis: "Order handling code and demonstration videos.",
        },
      },
      {
        title: "Consistent amounts and safe retries",
        kind: "설계와 구현",
        evidence: ["pocket-money", "pocket-retry"],
        problem:
          "Screens could display different totals after rounding. Retrying a request after a network error could also submit a transaction twice.",
        investigation: [
          "I checked how screens calculated amounts and fees and how the query client retried failed requests.",
        ],
        decision: [
          "Reads can safely run again. A failed response to an order or transfer can leave its execution status unknown.",
        ],
        implementation: [
          "I centralized KRW and USD formatting, decimal calculations and fee truncation. Reads retry once. Orders and transfers have automatic retries disabled.",
        ],
        comparison: [
          {
            label: "Amounts",
            before: "Each view could round independently.",
            after: "Use shared decimal and currency rules.",
          },
          {
            label: "Retries",
            before: "A repeated write could duplicate an order.",
            after:
              "Retry reads once and disable automatic transaction retries.",
          },
        ],
        validation: {
          results: [
            "I verified the shared calculation and retry settings in the client code.",
          ],
          limit:
            "The server still needs duplicate detection for repeated submissions.",
          basis: "currency.ts and providers.ts.",
        },
      },
      {
        title: "Fixing an incorrect account setup prompt",
        kind: "문제 해결",
        evidence: ["pocket-cma"],
        problem:
          "Returning users could see an account setup prompt after their session expired.",
        investigation: [
          "A missing user ID reached the CMA lookup. The server returned 404, which the UI interpreted as an account that had never been opened.",
        ],
        decision: [
          "Authentication must succeed before the client can infer that an account is missing.",
        ],
        implementation: [
          "I checked the user ID in five CmaQueryService methods. A 401 initiates token refresh, while 404 indicates an authenticated user without an account. The screen retains cached data during refresh.",
        ],
        comparison: [
          {
            label: "Expired session",
            before: "A 404 opened account setup.",
            after: "A 401 triggers token refresh.",
          },
          {
            label: "Account display",
            before: "Refresh could hide an existing account.",
            after: "Keep cached data until the lookup completes.",
          },
        ],
        validation: {
          results: [
            "I added regression tests for the home and balance queries. All six service tests passed.",
          ],
          limit:
            "These tests cover the service queries. They do not simulate every browser session or network failure.",
          basis:
            "CmaQueryServiceTest and the corresponding server and UI changes.",
        },
      },
    ],
    outcomes: [
      "My teammates and I demonstrated saving change, placing fractional orders and viewing holdings. I connected order entry to the verification API and fixed the CMA lookup error.",
    ],
  },
  aiops: {
    summary:
      "An operations prototype that ranks errors by severity, suggests explanations for new codes and flags recurring log patterns.",
    team: "Individual project",
    role: "Requirements, APIs, six operator views, Dify workflows, test tooling and final presentation",
    audience:
      "Operations staff investigating unfamiliar error codes and repeated failures",
    status: "Shinhan Securities internship",
    operation: "Development and scenario testing",
    users: "",
    result: "Six operator views and ten error scenarios tested",
    resultContext: "Individual internship project at Shinhan Securities",
    background:
      "Operations staff need to interpret new errors and spot patterns across repeated log entries. I built a prototype that brings the evidence and suggested actions into one place.",
    usage:
      "Known codes use a dictionary. AI suggests an explanation for each new code, and an operator reviews it before it enters the dictionary. Every ten minutes the tool checks the previous fifteen minutes for recurring errors and spikes.",
    learning:
      "An empty dashboard can mean the analysis failed. I learned to trace a request all the way to the external service and make failures visible in the logs.",
    contributions: [
      {
        title: "From requirements to the dashboard",
        description:
          "I gathered requirements, designed the server APIs and built six views. These covered the dashboard, anomaly list and details, log search, review queue and approved error dictionary.",
      },
      {
        title: "Analysis and testing",
        description:
          "I connected Dify to the classification and pattern analysis workflows, built a scenario injector and presented the design and test results.",
      },
    ],
    choices: [
      {
        technology: "Dictionary lookup and a background worker",
        reason:
          "Known codes can return immediately. A bounded queue keeps slow model calls out of log ingestion.",
      },
      {
        technology: "Thymeleaf and H2",
        reason:
          "Server-rendered pages and a file-backed database let me run the prototype on an isolated network.",
      },
      {
        technology: "Dify and operator review",
        reason:
          "Dify generates candidate explanations. Operators decide which suggestions to add to the dictionary.",
      },
    ],
    cases: [
      {
        title: "Keeping log ingestion responsive during AI analysis",
        kind: "문제 해결",
        evidence: ["ai-ingest", "ai-async"],
        problem:
          "A request for an unknown code could wait up to 392 seconds for an AI response in development. Repeated codes could trigger duplicate calls.",
        investigation: [
          "I traced the request from ingestion through the dictionary lookup to Dify. Only codes missing from the dictionary needed analysis.",
        ],
        decision: [
          "I kept known-code lookups synchronous and moved new codes to a single background worker.",
        ],
        implementation: [
          "ingestOne checks the dictionary and calls submitMiss for an unknown code. An inFlight set suppresses duplicate work. A LinkedBlockingQueue holds up to 100 tasks. I remove the key after completion or rejection.",
          "I checked Dify’s data.status even on HTTP 200. I allowed one retry for selected transient errors or 5xx responses, excluding 4xx responses and read timeouts. Failed classifications go to manual review.",
        ],
        comparison: [
          {
            label: "Known codes",
            before: "An AI request could delay ingestion.",
            after: "Return the dictionary entry immediately.",
          },
          {
            label: "Repeated codes",
            before: "The same request could run twice.",
            after: "Track each code while analysis is pending.",
          },
          {
            label: "Full queue",
            before: "A growing backlog could exhaust memory.",
            after: "Reject excess tasks and log a warning.",
          },
          {
            label: "Workflow errors",
            before: "HTTP 200 could hide a failed workflow.",
            after: "Check workflow status and flag failures for review.",
          },
        ],
        comparisonNote:
          "The 392 seconds refer to an observed model wait in development. I did not measure a reduction in model runtime.",
        validation: {
          results: [
            "The API could accept a log without waiting for analysis. Repeated codes shared the pending work.",
          ],
          limit:
            "A full queue can drop an analysis even after the API accepts the log. The in-memory queue has no recovery mechanism.",
          basis:
            "IngestService, IngestAsyncConfig, DifyClient and ClassifierService.",
        },
      },
      {
        title: "Restoring timestamps in pattern analysis requests",
        kind: "문제 해결",
        evidence: ["ai-mapper"],
        problem:
          "The dashboard showed no anomalies, even when test logs contained a pattern.",
        investigation: [
          "I traced the request and found that a new ObjectMapper lacked the date module. Serialization failed before Dify received the request. The exception handler returned an empty list.",
        ],
        decision: [
          "I needed the date handling already configured by Spring and the field naming convention expected by Dify.",
        ],
        implementation: [
          "I copied the injected mapper, applied SNAKE_CASE and added logs to distinguish failed requests from empty results. I also aligned the severity value F with FATAL.",
        ],
        comparison: [
          {
            label: "Timestamps",
            before: "Serialization failed before transmission.",
            after: "Reuse the configured date module.",
          },
          {
            label: "Severity",
            before: "F and FATAL were interpreted differently.",
            after: "Normalize F to FATAL.",
          },
        ],
        validation: {
          results: [
            "The client could serialize dated events and send them to the workflow. Logs distinguished errors from successful empty results.",
          ],
          limit:
            "The exception handler still returns an empty list, so operators need logs to distinguish those cases.",
          basis:
            "DifyPatternClient, ClassifierService and dashboard severity handling.",
        },
      },
      {
        title: "Testing ten scenarios in 30 seconds",
        kind: "문제 해결",
        evidence: ["ai-scenario"],
        problem:
          "Testing recurring failures in real time meant waiting for the detection window to build up.",
        investigation: [
          "I checked which timestamps the detection logic used and when the scheduled job ran.",
        ],
        decision: [
          "Synthetic events with historical timestamps could exercise the same analysis window without waiting for time to pass.",
        ],
        implementation: [
          "I built ScenarioInjector to create ten patterns, write events in batches using saveAll and trigger detection immediately.",
        ],
        comparison: [
          {
            label: "Test time",
            before: "About one hour waiting for events and scheduled checks.",
            after:
              "About 30 seconds using predated events and immediate checks.",
          },
        ],
        validation: {
          results: [
            "The development check for ten scenarios went from about an hour to 30 seconds.",
          ],
          limit:
            "Synthetic scenarios do not establish production detection accuracy or reproduce a prolonged outage.",
          basis: "ScenarioInjector.java and development scenario records.",
        },
      },
    ],
    outcomes: [
      "I separated log acceptance from AI processing and used synthetic events to reduce the time to test ten scenarios from about an hour to 30 seconds in development.",
    ],
  },
  solmate: {
    summary:
      "A stock market simulator where beginners practice trading at live prices, record their decisions and get feedback from a mentor.",
    team: "5 people",
    role: "Home and journal screens, authentication and market data APIs. Shared work on orders and chart performance.",
    audience:
      "New investors practicing how to make and explain trading decisions",
    status: "Academy team project",
    operation: "Deployed and demonstrated",
    users: "",
    result: "Average p95 latency fell 72.7% for hourly charts in k6 tests",
    resultContext:
      "Team result with up to 10 virtual users and 10 database connections.",
    background:
      "A trade history shows what a person bought or sold. Our team wanted learners to revisit the reasoning behind each trade as well.",
    usage:
      "Choose a stock and a price, explain the decision and submit a simulated order. Once it fills, you can review the trade in your journal and ask a mentor for feedback.",
    learning:
      "I learned to report latency with the workload and failure rate. The same chart query behaved differently when we changed concurrency and the state of the server.",
    contributions: [
      {
        title: "Screens and APIs",
        description:
          "I built the home and trading journal screens and APIs for authentication, stock indexes and exchange rates. The journal shows the original note alongside the fill details.",
      },
      {
        title: "Team implementation and testing",
        description:
          "I worked with teammates on buy orders, cancellations and sharing live quotes across tabs. We changed how charts queried historical data and compared response times with k6.",
      },
    ],
    choices: [
      {
        technology: "PostgreSQL and precomputed bars",
        reason:
          "Storing intermediate price bars reduced the number of rows needed for longer intervals.",
      },
      {
        technology: "Pessimistic locks and transactions",
        reason:
          "A row lock protects the balance while a transaction reserves cash and records a pending order.",
      },
      {
        technology: "SharedWorker and STOMP",
        reason:
          "One worker manages subscriptions for multiple tabs and sends quotes to the tabs watching each symbol.",
      },
    ],
    cases: [
      {
        title: "Measuring chart latency under different loads",
        kind: "성능 비교",
        evidence: ["sol-candle"],
        problem:
          "Rebuilding longer chart intervals from one-minute bars on every request slowed down historical chart queries.",
        investigation: [
          "We compared two runs per approach across 199 stocks and six intervals, recording latency and failures with k6.",
        ],
        decision: [
          "We could reuse stored 30-minute bars for hourly charts and monthly bars for yearly charts.",
        ],
        implementation: [
          "We changed the PostgreSQL queries and compared both methods at up to 10 virtual users with 10 database connections. We also tested higher loads and a larger connection pool.",
        ],
        comparison: [
          {
            label: "30-minute p95, mean across runs",
            before: "750.2 ms",
            after: "408.2 ms, down 45.6%",
          },
          {
            label: "Hourly p95, mean across runs",
            before: "1,190.7 ms",
            after: "324.5 ms, down 72.7%",
          },
          {
            label: "Source data",
            before: "Aggregate one-minute bars on each request.",
            after:
              "Read stored 30-minute bars and combine pairs for hourly charts.",
          },
        ],
        validation: {
          results: [
            "Both methods completed the smaller test without errors. Failures increased at up to 500 virtual users across all six intervals. We also observed timeouts with 50 database connections.",
          ],
          limit:
            "Run order and server recovery could have affected the results. The test measured chart requests, so it cannot establish order consistency or production capacity.",
          basis: "Original k6 runs and CandleService.java.",
        },
      },
      {
        title:
          "Keeping cash and journal entries consistent across order states",
        kind: "설계와 구현",
        evidence: ["sol-order"],
        problem:
          "Concurrent orders could spend the same cash, while a cancellation could leave an incorrect balance or journal entry.",
        investigation: [
          "We traced the changes to available cash, order status and journal entries from acceptance to a fill or cancellation.",
        ],
        decision: [
          "We needed to reserve funds before a fill and undo that reservation if a pending order was cancelled.",
        ],
        implementation: [
          "We locked the account row, checked available funds and saved the deduction, PENDING order and journal entry in one database transaction. Cancellation checks the state, returns the funds and removes the related entry.",
          "A Redis sorted set tracks pending work separately. The fill handler uses a per-order lock with a five-second lifetime.",
        ],
        comparison: [
          {
            label: "Acceptance",
            before: "An accepted order could appear complete.",
            after: "Reserve cash and save the pending order and journal entry.",
          },
          {
            label: "Cancellation",
            before: "Changing only the status could leave the cash reserved.",
            after: "Return cash and delete the pending entry.",
          },
        ],
        comparisonNote:
          "We considered the risks of concurrent orders during design.",
        validation: {
          results: [
            "We checked the order and cancellation paths in the team implementation.",
          ],
          limit:
            "Database and Redis writes are separate. The Redis lock uses a fixed value and is deleted without verifying ownership. We did not implement reconciliation or replay.",
          basis:
            "TradeService and TradeOrderService on the team’s develop branch.",
        },
      },
      {
        title: "Keeping quotes live when one tab closes",
        kind: "설계와 구현",
        evidence: ["sol-worker"],
        problem:
          "Closing one tab could interrupt another tab watching the same stock.",
        investigation: [
          "We traced which browser tabs were receiving each symbol and when they requested an unsubscribe.",
        ],
        decision: [
          "A subscription should stay active while at least one tab still needs the quote.",
        ],
        implementation: [
          "We shared the STOMP connection in a SharedWorker and stored a set of MessagePorts for each symbol. Closing a tab removes its port. The last port triggers an unsubscribe. The worker restores active subscriptions on reconnect.",
        ],
        comparison: [
          {
            label: "Connection",
            before: "Tabs could open separate connections.",
            after: "One worker tracks listeners for each symbol.",
          },
          {
            label: "Tab closure",
            before: "One tab could end a shared subscription.",
            after: "Unsubscribe after removing the last listener.",
          },
        ],
        comparisonNote:
          "This comparison describes the design. We did not measure the change in connection count.",
        validation: {
          results: [
            "The worker keeps a subscription active for remaining listeners and registers it again after a disconnect.",
          ],
          limit:
            "Quotes missed during a disconnect are not replayed. We did not run a long-duration multi-tab benchmark.",
          basis:
            "Subscription and reconnect logic in stompSharedWorker.ts and the connection diagram.",
        },
      },
    ],
    outcomes: [
      "Our team reduced chart latency under the smaller test load. The higher failure rate at heavier loads showed why we needed to check failures alongside response times.",
    ],
  },
  mcp: {
    summary:
      "Seven tools that help developers extract text, styles and images from Figma and save files while building web pages.",
    team: "Individual extension of an open-source project",
    role: "Implemented seven tools, input validation and file output",
    audience: "Developers turning Figma designs into web pages",
    status: "Internal developer tooling at Echo Marketing",
    operation: "Used in development",
    users: "",
    result: "Seven tools for reading designs and saving files",
    resultContext: "My additions to an existing open-source MCP server.",
    background:
      "Moving text, styles and images from a design into a codebase required repeated lookups. I extended cursor-talk-to-figma-mcp to make that information available in the development environment.",
    usage:
      "Provide a Figma URL and node ID in an AI development tool. The server retrieves design data through the Figma REST API and saves images or supplied files locally. The developer checks the result against the design at different screen sizes.",
    learning:
      "I learned to preserve the source of each design element. A node ID helps locate repeated text, and comparing the page with the design lets me check the layout and interactions.",
    contributions: [
      {
        title: "Seven MCP tools",
        description:
          "I added tools to inspect design elements and components, retrieve and process styles, extract text, download images and save output files.",
      },
      {
        title: "Validation and communication",
        description:
          "I defined required fields and input types with Zod and returned source node details. I also fixed a communication issue caused by diagnostic logs in the response stream.",
      },
    ],
    choices: [
      {
        technology: "Model Context Protocol (MCP)",
        reason:
          "MCP lets a compatible development client call individual design and file operations.",
      },
      {
        technology: "Figma REST API and Zod",
        reason:
          "The API provides node data. Zod checks tool arguments before each call.",
      },
      {
        technology: "Standard input and output",
        reason:
          "The client exchanges protocol messages with a local process. Diagnostic output needs its own stream.",
      },
    ],
    cases: [
      {
        title: "Tracing extracted text back to the design",
        kind: "설계와 구현",
        evidence: ["figma-node"],
        problem:
          "The same words often appear in several places. Plain text left developers searching for the original layer.",
        investigation: [
          "I checked the Figma node tree and found that each text node already included its own ID and name.",
        ],
        decision: [
          "Preserving the node identity would let developers match a string to its source.",
        ],
        implementation: [
          "I traversed the tree recursively, read characters from TEXT nodes, trimmed whitespace and returned the text with the node ID and name.",
        ],
        comparison: [
          {
            label: "Text",
            before: "Identical wording was hard to trace.",
            after: "Return the text, node ID and layer name.",
          },
          {
            label: "Workflow",
            before: "Developers repeated lookups and file handling.",
            after: "Expose separate lookup and output tools.",
          },
        ],
        validation: {
          results: [
            "Developers could check an extracted string against its source and save associated files.",
          ],
          limit:
            "Responsive layout and accessibility still need manual review against the design.",
          basis: "Tool registration and traverseNode in server.ts.",
        },
      },
      {
        title: "Fixing unreadable responses from a running server",
        kind: "문제 해결",
        evidence: ["figma-log"],
        problem:
          "The server started, but the client could not parse some responses.",
        investigation: [
          "I checked the returned data and inspected the output stream. Startup and diagnostic messages were mixed with protocol messages on stdout.",
        ],
        decision: ["The client expects only protocol responses on stdout."],
        implementation: [
          "I routed five logging calls through a logger that uses process.stderr.write. StdioServerTransport retained stdout for protocol responses.",
        ],
        comparison: [
          {
            label: "Output stream",
            before: "Logs and protocol messages shared stdout.",
            after: "Write logs to stderr and responses to stdout.",
          },
        ],
        validation: {
          results: [
            "I verified the separation of diagnostic output and protocol responses.",
          ],
          limit: "I did not measure error rates or long-term availability.",
          basis:
            "The logger and StdioServerTransport configuration in server.ts.",
        },
      },
    ],
    outcomes: [
      "I extended the server with seven tools and added validated inputs and traceable design references. I also separated diagnostics from protocol responses.",
    ],
  },
  elo: {
    summary:
      "An internal A/B testing platform for comparing how often visitors add items to their cart and complete purchases on different store layouts.",
    team: "6 to 7 people",
    role: "Front-end development, variant assignment and purchase event tracking",
    audience: "Marketers and data teams comparing conversion rates by layout",
    status: "Echo Marketing",
    operation: "Launched internally on November 1, 2025",
    users: "About 20 online stores",
    result: "Purchase conversion rose from 2.7% to 3.9%",
    resultContext: "Observed during the team’s store layout improvements.",
    background:
      "After Google Optimize was retired, our team needed a way to compare visitor behavior across storefront layouts. Marketers needed to know which version each shopper saw before a purchase.",
    usage:
      "Visitors see either the original layout or a variation. Marketers compare add-to-cart and purchase rates for each version.",
    learning:
      "Asking marketers how they would compare purchases changed which events I collected and how long I retained their context. I also checked how a failed test would affect checkout.",
    contributions: [
      {
        title: "Consistent layouts",
        description:
          "I kept returning visitors on their assigned version for the duration of the test. If configuration failed to load, the original store remained available.",
      },
      {
        title: "Cart and purchase events",
        description:
          "I agreed on conversion criteria with marketers and a log format with back-end and data engineers. I sent the visitor’s initial traffic source with cart and purchase events.",
      },
    ],
    choices: [
      {
        technology: "URLSearchParams",
        reason:
          "Sorting query parameters let me compare equivalent URLs and avoid redundant redirects.",
      },
      {
        technology: "Cookies and sessionStorage",
        reason:
          "Test assignment must survive a return visit. The original traffic source only needs to persist within the same tab.",
      },
      {
        technology: "Fetch API",
        reason:
          "The browser retrieves test configuration and sends events in the agreed format.",
      },
    ],
    cases: [
      {
        title: "Keeping returning visitors in the same test group",
        kind: "문제 해결",
        problem:
          "A shopper could see different variants on different visits or lose the original traffic source while navigating.",
        investigation: [
          "I followed returning visitors and page changes to determine how long each piece of information needed to persist.",
        ],
        decision: [
          "The assignment needed to last until the test ended. Campaign information needed to last for the tab session.",
        ],
        implementation: [
          "I stored the assigned variant in a cookie until the end of the test and saved initial UTM values in sessionStorage. I normalized query parameters with URLSearchParams and prevented redirect loops.",
        ],
        comparison: [
          {
            label: "Return visits",
            before: "A shopper might see a different layout.",
            after: "Keep the first assignment until the test ends.",
          },
          {
            label: "Navigation",
            before: "The initial campaign could be lost.",
            after: "Retain the first source in the same tab.",
          },
        ],
        validation: {
          results: [
            "I checked that the assigned layout and traffic source persisted across the relevant page changes.",
          ],
          limit: "Internal code and individual customer records are private.",
          basis: "Internal A/B testing development records.",
        },
      },
      {
        title: "Agreeing on conversion criteria and handling failures",
        kind: "협업과 피드백",
        problem:
          "Marketers needed to distinguish cart additions from completed purchases. A failed experiment could also disrupt shopping.",
        investigation: [
          "I reviewed how marketers would compare results and worked with engineers to align the event fields.",
        ],
        decision: [
          "We needed separate records for each action and a way for shopping to continue if test settings were missing.",
        ],
        implementation: [
          "I linked each event to the variant and traffic source, kept the existing page when settings were unavailable and sent alerts for unknown URLs to Microsoft Teams.",
        ],
        comparison: [
          {
            label: "Missing settings",
            before: "A layout change could interrupt shopping.",
            after: "Keep the original page available.",
          },
          {
            label: "Team results",
            before: "2.7% purchase conversion and 190% return on ad spend.",
            after: "3.9% purchase conversion and 240% return on ad spend.",
          },
        ],
        comparisonNote: "The figures cover the team’s storefront improvements.",
        validation: {
          results: [
            "Marketers could compare purchase outcomes for the versions that visitors actually saw.",
          ],
          limit:
            "My individual contribution to the conversion change was not measured separately.",
          basis: "Internal collaboration records and team performance reports.",
        },
      },
    ],
    outcomes: [
      "I linked each purchase to the layout the visitor saw. During the team’s changes, return on ad spend rose from 190% to 240%.",
    ],
  },
  solvps: {
    summary:
      "A study platform for comparing accepted Baekjoon solutions and choosing practice problems based on solved.ac history.",
    team: "4 people",
    role: "Authentication, team dashboard, solution comparison, code collection and shared deployment automation",
    audience: "Study groups practicing algorithms together",
    status: "Academy team project",
    operation: "Deployed to AWS and verified sign-in",
    users: "",
    result:
      "Automatic solution sharing, study recommendations and AWS deployment",
    resultContext: "",
    background:
      "Study groups had to share accepted code manually and piece together which topics needed practice. We brought accepted submissions and study history into a team dashboard.",
    usage:
      "A Chrome extension sends a solution to the server once Baekjoon accepts it. Members can compare their code and review practice problems suggested from their history.",
    learning:
      "The build passed even though sign-in was broken. I learned to verify a real user action after deployment, especially when a release replaces configuration files.",
    contributions: [
      {
        title: "Authentication and study tools",
        description:
          "I built registration, sign-in, the team dashboard, solution comparison and the study roadmap.",
      },
      {
        title: "Code collection and analysis",
        description:
          "I developed a Chrome extension to collect accepted solutions and integrated the Claude API to analyze submission history.",
      },
      {
        title: "Deployment and sign-in",
        description:
          "I worked with teammates to automate deployments and fix a missing authentication file. I signed in after redeployment to verify the fix.",
      },
    ],
    choices: [
      {
        technology: "Next.js, Better Auth and PostgreSQL",
        reason:
          "I used Next.js for screens and server routes, Better Auth for membership and PostgreSQL for persistent data.",
      },
      {
        technology: "Server-Sent Events (SSE)",
        reason:
          "The server can report the status of each lookup as it happens while the user waits for the analysis.",
      },
      {
        technology: "AWS CodeDeploy and PM2",
        reason:
          "Deployment hooks let us preserve settings across releases and restart the application after restoring them.",
      },
    ],
    cases: [
      {
        title: "Sharing code only after grading finishes",
        kind: "문제 해결",
        evidence: ["solv-code"],
        problem:
          "The extension detected submissions, but accepted solutions sometimes failed to reach the team dashboard.",
        investigation: [
          "I traced submission, grading and upload logs. The editor held the code at submission time, before the judge had returned a verdict.",
        ],
        decision: [
          "The extension needed to preserve the code first and wait for the matching result.",
        ],
        implementation: [
          "I saved the code and language in chrome.storage.local, checked the grading page every 1.2 seconds up to 80 times and compared problem and submission IDs. Only an accepted verdict triggers upload. I tracked failed and completed uploads separately.",
        ],
        comparison: [
          {
            label: "Timing",
            before: "The verdict was unknown at submission.",
            after: "Save code first and wait for acceptance.",
          },
          {
            label: "Matching",
            before: "A stored solution could belong to an earlier submission.",
            after: "Compare both IDs and track upload status.",
          },
        ],
        validation: {
          results: [
            "The extension could associate an accepted verdict with the original submission before sharing it.",
          ],
          limit:
            "It does not retry indefinitely or recover every past omission. I did not measure long-term delivery rates.",
          basis: "Submission, grading and upload logic in content.js.",
        },
      },
      {
        title: "Restoring sign-in after deployment",
        kind: "문제 해결",
        evidence: ["solv-deploy"],
        problem:
          "A new release built successfully, but users could no longer sign in.",
        investigation: [
          "I traced the failure to the authentication settings in the .env file. Installing a release on EC2 removed the file from the application directory.",
        ],
        decision: [
          "We needed to preserve the settings outside the directory replaced during installation.",
        ],
        implementation: [
          "Our team used GitHub Actions and S3 with CodeDeploy. We changed deployment hooks to back up .env before installation, restore it afterward and stop on restoration failure. PM2 then restarts the application.",
        ],
        comparison: [
          {
            label: "Configuration",
            before: "Release installation removed the file.",
            after: "Back it up outside the app and restore it before startup.",
          },
          {
            label: "Sign-in",
            before: "The build passed but sign-in failed.",
            after: "Sign-in worked after restoration and restart.",
          },
        ],
        validation: {
          results: [
            "I signed in manually after redeployment and verified that authentication worked.",
          ],
          limit: "Sign-in testing and rollback remained manual.",
          basis:
            "appspec.yml, backup and restore scripts, and the post-deployment sign-in record.",
        },
      },
      {
        title: "Showing progress during AI analysis",
        kind: "설계와 구현",
        evidence: ["solv-stream"],
        problem:
          "Users had to wait for several data lookups without knowing what was happening.",
        investigation: [
          "I followed Claude’s tool requests for profile data, solution statistics and problem lists.",
        ],
        decision: ["Actual tool events could show which lookup was running."],
        implementation: [
          "I matched results to Claude requests using tool_use_id and streamed tool_call and tool_result events over SSE as the server started and finished each lookup.",
        ],
        comparison: [
          {
            label: "Waiting screen",
            before: "No detail was available until the final response.",
            after: "Show the start and completion of each lookup.",
          },
        ],
        validation: {
          results: [
            "Users could see which data the service was retrieving while they waited.",
          ],
          limit:
            "This verified progress reporting. I did not measure response time, recommendation quality or learning outcomes.",
          basis: "SSE events and tool results in the analysis API.",
        },
      },
    ],
    outcomes: [
      "Study groups could compare solutions and review recommended exercises. The restored authentication settings allowed users to sign in after a new deployment.",
    ],
  },
  paytrace: {
    summary:
      "A prototype that organizes everyday expenses such as rent and utility bills into a PDF report for a potential credit assessment.",
    team: "6 people",
    role: "Planning, four-step interface, PDF printing, GA4 events and email integration",
    audience:
      "People documenting expenses beyond their financial transaction history",
    status: "Academy team project",
    operation: "Prototype",
    users: "",
    result: "A working flow from reviewing expenses to saving a report",
    resultContext: "Prototype interface and document output.",
    background:
      "We explored how people could present regular expenses alongside a limited financial history. The prototype focused on reviewing information and preparing a report.",
    usage:
      "Follow the data connection and consent screens, review sample expenses and use the browser print dialog to save a PDF.",
    learning:
      "I learned to separate the action an analytics event records from the outcome a user wants. Opening a print dialog and saving a PDF are different events.",
    contributions: [
      {
        title: "User flow and reports",
        description:
          "I helped plan the service and built the four-step interface and PDF workflow. I separated print styles from screen styles and added guidance for blocked pop-ups.",
      },
      {
        title: "Event tracking and email",
        description:
          "I connected Google Analytics 4 (GA4) events and integrated email delivery with Express and Nodemailer.",
      },
    ],
    choices: [
      {
        technology: "A dedicated pdf.html and print CSS",
        reason:
          "A separate page keeps screen controls and responsive styles out of the printed document.",
      },
      {
        technology: "localStorage and browser printing",
        reason:
          "The print page reads the same report data and uses the browser’s built-in PDF option.",
      },
      {
        technology: "Express and Nodemailer",
        reason: "A server route handles email delivery for the prototype.",
      },
    ],
    cases: [
      {
        title: "Keeping the report layout intact in print",
        kind: "문제 해결",
        evidence: ["pay-print"],
        problem:
          "A report that looked correct on screen lost its layout when printed.",
        investigation: [
          "I compared the screen layout and the print preview. Responsive interface styles carried over to the printed page.",
        ],
        decision: [
          "A separate print view could use the same data and its own layout.",
        ],
        implementation: [
          "I serialized the report as JSON under paytracePdfData in localStorage. The new pdf.html page reads the data, applies @media print rules and calls window.print().",
        ],
        comparison: [
          {
            label: "Layout",
            before: "Screen styles changed the printed layout.",
            after: "Render the same data with dedicated print styles.",
          },
          {
            label: "Workflow",
            before: "A single view handled review and printing.",
            after: "Separate on-screen review from PDF output.",
          },
        ],
        validation: {
          results: ["I checked the review and print layouts separately."],
          limit:
            "This check covers the prototype layout. It does not guarantee identical output on every browser or printer, or validate the underlying data for credit assessment.",
          basis: "Print logic in script.js and pdf.html.",
        },
      },
      {
        title: "Handling a blocked print window",
        kind: "설계와 구현",
        evidence: ["pay-print"],
        problem:
          "If the browser blocked a pop-up, clicking the print button appeared to do nothing and left temporary report data behind.",
        investigation: [
          "I checked what window.open returned when the browser blocked the new window and reviewed the exception path.",
        ],
        decision: [
          "Users needed to know why nothing opened and how to try again.",
        ],
        implementation: [
          "I checked for a null return, displayed instructions to allow pop-ups and cleared temporary data. I also cleared it on exceptions and recorded the pdf_download_click event separately.",
        ],
        comparison: [
          {
            label: "Blocked window",
            before: "The user saw no progress.",
            after:
              "Explain the block, remove temporary data and allow another attempt.",
          },
        ],
        comparisonNote:
          "The comparison describes failure handling. I did not measure pop-up block rates or conversion changes.",
        validation: {
          results: [
            "The user can retry after allowing pop-ups. GA4 records the click.",
          ],
          limit:
            "A click cannot confirm that the PDF was saved or establish a successful download rate.",
          basis:
            "The window.open return check and error handling in script.js.",
        },
      },
    ],
    outcomes: [
      "I implemented the four-step flow, report printing, analytics events and email integration.",
      "OCR, scraping and MyData integration remained at the design stage. We did not collect real financial data or validate a credit score.",
    ],
  },
};

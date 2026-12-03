// Dev-only: copy variants for case studies, switchable on the page in `astro dev`
// (CopySwitcher.astro). Never shipped: the switcher renders only when import.meta.env.DEV.
// After the author picks, the winner goes into src/content/projects/<slug>.md and the
// slug's entry here is deleted.
//
// Rules for every variant (docs/DECISIONS.md, "Copy — 2026-11-28"): no invented facts;
// copy describes the body of work and never points at the visuals ("like this", "this
// brochure"); no AI-slop vocabulary; chapters follow the visuals' strands in order.

export type CopyVariant = {
  id: string;
  name: string;
  summary: string; // meta description
  intro: string[];
  role?: string;
  team?: string;
  teamSize?: string;
  scope?: string[];
  chapters: [string, string, string]; // blank line = new paragraph
};

export const copyVariants: Record<string, CopyVariant[]> = {
  // Schneider Electric: B+ picked 2026-11-28 and moved into the .md; variants deleted.
  // Twisto: C+ picked 2026-11-28 and moved into the .md; variants deleted.
  // Docplanner Websites: C+ intro B picked 2026-11-28 and moved into the .md; variants deleted.
  // Docplanner Payments: C+ picked 2026-11-28 and moved into the .md; variants deleted.
  // ZENimator: C picked 2026-12-03, revised to C+ and moved into the .md; variants deleted.
  // ZEN.COM Cash: "Now" (the .md) = A "Where the app ends"; B and C below. Directions by Fable
  // (archive/zen-cash/directions/cash-directions.md §2), facts in DECISIONS "ZEN.COM Cash".
  cash: [
    {
      id: 'b',
      name: 'B · One place for cash',
      summary:
        'Cash at ZEN.COM: Cash Hub in the app, an ATM and cash point locator, and the CashCard from Euronet ATMs to the distributor portal, for a fintech with 1.5 million customers.',
      intro: [
        'ZEN.COM has no branches: cash moves in and out of an account through partners’ ATMs, shops and money transfer agents. In the app those options sat in different places, sorted by whether you had a card on you, and nothing showed where they were.',
        'I joined the Cash team in October 2025 as Senior Product Designer, one of four people, and designed where cash lives in the app, how people find a place to use it, and the CashCard, from the ATM to the tools that manage it.',
      ],
      chapters: [
        'I designed Cash Hub: one screen for depositing, withdrawing and finding a cash point, with the two main actions on top and the locator under them. Fee notes point to the customer’s plan instead of a number that goes out of date, and the Paysafecash top-up became one short path that ends on a barcode for the till. For Euronet’s deposit ATMs, live since March 2026 at more than 4,800 machines in Poland, I designed the flow in the app, its instructions and the screens on the machine.\n\nAbout 155,000 people used Cash Hub in its first four months of tracking.',
        'The locator shows every ATM and cash point on a map and in a list, with filters for services and currencies and a details card that answers “can I deposit here, and is it open?” before the walk. An in-app survey I set up with our researcher, Maciej Czapczyński, and the app’s analytics shaped what it puts first. I then brought the locator on zen.com to the same filters and the same point card as the app.\n\nAbout 7 in 10 people who opened Cash Hub went to the point search, so the team made the locator a main feature, with a tile of its own on the hub.',
        'A CashCard turns cash into a code for paying online. At a Euronet ATM anyone can buy one, with or without a ZEN.COM account, and get the code by text or on a printed card. Distributors sell it in shops and online; for them I designed a module in my.zen.com with every card they issued, its status and balance, and for ZEN’s operations team the Back Office screens for vouchers, transactions and distributors.\n\nDistributors now check their cards and balances themselves, fewer questions reach support and operations, and settlement reports are generated automatically, not by hand. ZEN.COM’s gross profit from ATMs grew 67% between October 2025 and June 2026.',
      ],
    },
    {
      id: 'c',
      name: 'C · What people came for',
      summary:
        'Cash at ZEN.COM, shaped by what customers did: Cash Hub, the locator most of them opened it for, and the CashCard from Euronet ATMs to the back office.',
      intro: [
        'When I joined ZEN.COM’s Cash team in October 2025, the app had no single place for cash and no map of where to deposit or withdraw it. We planned a Cash Hub with deposits and withdrawals up front and a locator to support them.',
        'Then the usage data came in: about 7 in 10 people who opened Cash Hub went on to look for a cash point. As Senior Product Designer in a team of four, I kept checking the rest of the work, in the app, at the ATM and in the tools behind it, against what people actually did.',
      ],
      chapters: [
        'I designed Cash Hub around two main actions, deposit and withdraw, with copy that leads with what you get, and cut the Paysafecash top-up to one short path ending on a barcode for the till. For Euronet’s deposit ATMs I designed the flow in the app, its instructions and the screens on the machine. I read the first months of analytics myself and flagged where the tracking couldn’t yet answer the team’s questions, before the numbers went around.\n\nAbout 155,000 people used Cash Hub in its first four months of tracking.',
        'An in-app survey I set up with our researcher, Maciej Czapczyński, showed that most people look for a point when they need cash right away. The locator answers that: a map and a list, filters for services and currencies, points that group as you zoom out, a details card with opening hours, and a hand-off to the maps app people already use. The locator on zen.com got the same filters and the same card.\n\nThe data earned the locator a tile of its own on Cash Hub, right under the two main actions.',
        'The same habit carried over to the CashCard, a code for paying online sold through two channels. At a Euronet ATM, I checked the purchase flow state by state, down to a missed text or an empty printer. For distributors in my.zen.com, a dashboard of metrics went after the team reviewed it, because what they needed was the list of their cards. In Back Office, operators see only the fields they act on.\n\nDistributors now check their cards and balances themselves, fewer questions reach support and operations, and settlement reports are generated automatically, not by hand. ZEN.COM’s gross profit from ATMs grew 67% between October 2025 and June 2026.',
      ],
    },
  ],
};

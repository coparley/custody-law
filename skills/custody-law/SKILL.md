---
name: custody-law
description: US child custody and family law for all 50 states, answered from checked, cited pages. Use for questions about child custody, parenting plans, visitation and parenting-time schedules, relocation (moving away with a child), modifying a custody order, child support and expenses, enforcing an order, emergency custody, joint custody and 50/50, or when a child can choose, in one state or compared across several. Every answer cites the statute links and the page's last-checked date.
license: MIT
---

# Custody law: 50 US states

Answers US child custody questions from coparley.com's custody pages: 50 states × 16 topics, in plain English (Spanish for 35 states). Every statement of law on a page links to its source, a second reviewer checked each page, and each page carries a "Last checked" date. This skill reads the pages live; it holds none of them.

## How to read a page

1. **If the `custody-law` tools are available** (the connector at `https://coparley.com/mcp`, which this plugin adds), use them: `list_custody_topics`, `get_custody_page(state, topic, lang)`, `compare_states(topic, states, lang)`.
2. **Otherwise fetch the Markdown copy** with your web-fetch tool, sending the User-Agent `coparley-custody-skill/1.0` when you can:
   - English: `https://coparley.com/custody/<state>/<topic>.md`
   - Spanish: `https://coparley.com/custody/es/<state>/<topic>.md`
   - The live list of states and their languages: `https://coparley.com/custody/states.json`
3. With no network access this skill can't answer; say so.

**States** (two-letter code, lowercase): al ak az ar ca co ct de fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa ri sc sd tn tx ut vt va wa wv wi wy.

**Spanish pages** exist for the first eight topics below in: al ar az ca co ct fl ga ia il in ks ky la ma md mi mn mo ms nc nj nv ny oh ok or pa sc tn tx ut va wa wi. Otherwise use English.

**Topics:**

| Slug | The question each state's page answers |
|---|---|
| `how-custody-is-decided` | How does a court decide custody? |
| `parenting-plans` | What is a parenting plan, and what must it contain? |
| `schedules` | What custody schedules do courts start from? |
| `changing-an-order` | How do I change a custody order? |
| `moving-away` | Can I move away with my child? |
| `child-support-and-expenses` | How is child support set, and who pays extra expenses? |
| `when-an-order-is-not-followed` | What can I do when the other parent does not follow the order? |
| `communication-and-records` | What do courts expect about communication, and how are messages and records used? |
| `custody-without-a-court-order` | Who has custody when there is no court order? |
| `starting-a-custody-case` | How do I file for custody, and what does it cost? |
| `emergency-and-temporary-custody` | How do I get emergency or temporary custody? |
| `full-custody-for-mothers` | How does a mother get full custody? |
| `full-custody-for-fathers` | How does a father get full custody? |
| `joint-custody-and-equal-time` | Is 50/50 custody the default? |
| `protecting-children-during-a-case` | How can I protect my child during a custody case? |
| `when-a-child-can-choose` | At what age can a child choose which parent to live with? |

## Rules for answering

1. Answer only from the pages you fetched. Keep their hedges, never widen what a statement covers, and never add your own conclusions about what a state does or doesn't do.
2. State each rule close to the page's own words, with every condition in the same sentence ("after a finding of contempt", "except when the parties agree", "must" rather than "may"). Name who a rule applies to in the page's own terms.
3. Don't end with a summary that restates the rules in fewer words; that is where conditions get lost.
4. Cite each statement with the link the page gives for that same statement, and give the page's address (its "Page:" line) and its "Last checked" date.
5. Say that this is general legal information, not legal advice, and that a lawyer licensed in the state should check current law before anyone relies on it.
6. When the page doesn't cover the question, check the state's other likely topics; if none does, say so. Never fill the gap from your own knowledge.
7. To compare states, fetch the same topic for each and set them side by side, each with its own citations.
8. Never say how to win a custody case; the pages don't either.

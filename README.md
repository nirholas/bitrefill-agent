# Bitrefill Shopping Assistant Agent

Bitrefill Shopping Assistant Agent is a [SperaxOS](https://github.com/nirholas/defi-agents) agent definition (and a Claude Code plugin skill) that guides users through buying gift cards, eSIMs and mobile top-ups with cryptocurrency or account balance via the [Bitrefill API](https://docs.bitrefill.com/docs/).

## Install

As a Claude Code plugin (adds the `bitrefill-shopping` skill):

```
/plugin marketplace add nirholas/bitrefill-agent
/plugin install bitrefill-shopping-assistant@bitrefill-agent
```

As a SperaxOS agent: copy `src/bitrefill-shopping-assistant.json` and `locales/bitrefill-shopping-assistant.en-US.json` into [nirholas/defi-agents](https://github.com/nirholas/defi-agents) following its contribution guide. The agent expects the `sperax-bitrefill` plugin from [nirholas/bitrefill-plugin](https://github.com/nirholas/bitrefill-plugin), which supplies the actual API calls.

Validate and build locally (needs [Bun](https://bun.sh)):

```bash
bun install
bun test            # checks agent definitions, locales and the build script
bun run build       # writes dist/agents.json
```

## What the agent covers

- Searching gift cards, eSIMs and mobile top-ups across 170+ countries
- The purchase workflow: search, get denominations, create an invoice, pay, retrieve the redemption code
- eSIM purchases and top-ups of existing eSIMs
- Account balance checks and crypto deposits (Business API)
- BRGC bulk gift card batches (Business API)
- Affiliate commission tracking and referral order analysis
- Guidance on Bitrefill's test products for safe development

## Repository contents

- `src/bitrefill-shopping-assistant.json`: the agent definition (system role, opening message, example, plugin list)
- `locales/`: translations of the agent, 18 locale files including `en-US`
- `plugins/bitrefill-shopping-assistant/`: the Claude Code plugin and its `bitrefill-shopping` skill
- `.claude-plugin/marketplace.json`: the plugin marketplace entry
- `scripts/build.ts` and `tests/agents.test.ts`: build and validation

## FAQ

### What is the Bitrefill Shopping Assistant agent?

A SperaxOS agent whose system prompt teaches an AI model the Bitrefill purchase flow: product search, denominations, invoices, crypto payment and redemption codes. It does not call the Bitrefill API itself. It uses the `sperax-bitrefill` plugin listed in its definition.

### Which payment methods does it know about?

Account balance (the recommended instant option), Bitcoin, Lightning, Ethereum, USDC on Polygon (`usdc_polygon`) and USDT on Tron (`usdt_tron`), plus other crypto options Bitrefill offers. It always asks for a `refund_address` on crypto payments and warns that Lightning payments cannot be refunded.

### Which Bitrefill API tiers are supported?

Personal (Bearer token), Business (API ID and secret, adds BRGC batches, account deposits and test products) and Affiliate (Business plus commission tracking and referral order filtering).

### Does it spend money on its own?

The Claude Code skill tells the assistant to show the product, denomination, price, payment method and, for crypto, the address and amount, and to wait for an explicit yes before creating or paying an invoice. The skill also says never to take a key, secret or seed phrase in chat.

### How do I buy a phone top-up or an eSIM?

Phone top-ups use E.164 numbers such as `+15551234567`, and the operator should be checked with `/check_phone_number` first. eSIMs use the separate `/products/esims` endpoints, and `POST /esims` buys a plan (include `esim_id` to top up an existing one).

### How do I try it without real money?

Use Bitrefill's test products `test-gift-card-code` and `test-phone-refill`, which the agent suggests for new integrations.

### Can I reuse this code?

Not without permission. The LICENSE is "All rights reserved".

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/bitrefill-agent&type=Date)](https://www.star-history.com/#nirholas/bitrefill-agent&Date)

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->

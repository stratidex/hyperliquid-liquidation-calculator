# Hyperliquid liquidation price calculator — crypto, stocks, gold (360 markets)

**Open the calculator: https://stratidex.github.io/hyperliquid-liquidation-calculator/** · [en français](https://stratidex.github.io/hyperliquid-liquidation-calculator/fr/)

Where would a Hyperliquid position be liquidated? Pick any of the 360 markets — BTC, ETH, NVDA, TSLA, gold, oil, the S&P 500,
currencies — set the side, the leverage and the margin, and read the liquidation price, with cross or isolated margin. The
maximum leverage and the margin mode of every market are refreshed every day (last update: 2027-01-02); the price is read live.
Made by [StratiDex](https://stratidex.io), the trading platform for Hyperliquid: on the web, on your phone and in Telegram.

## The formula

The calculator applies the formula Hyperliquid publishes in [its documentation](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations):

```
liq_price = price - side * margin_available / position_size / (1 - l * side)
```

- `side` is 1 for a long and −1 for a short.
- `l` is 1 divided by the maintenance leverage. The maintenance margin is half of the initial margin at maximum leverage, so the
  maintenance leverage is twice the maximum leverage of the market: 80 for a 40x market, 20 for a 10x market.
- With **cross** margin, `margin_available` is the account value minus the maintenance margin required: the liquidation price
  depends on the account value and the position size, not on the leverage you set.
- With **isolated** margin, `margin_available` is the isolated margin minus the maintenance margin required: the margin is the
  position size divided by the leverage, so the leverage sets the liquidation price.
- The result is for one position, in the first margin tier of the market.

Example: a long of $1,000 on a 10x-maximum market, isolated, at 5x leverage. The margin is $200, `l` is 1/20 and the maintenance
margin is $50, so $150 is available: the liquidation price is the entry price × (1 − 0.15 / 0.95), 15.8 % below the entry.

## Checked against live positions

On 24 December 2026 the formula was compared with the liquidation price Hyperliquid itself reports
(`clearinghouseState` → `liquidationPx`) for 124 open positions on accounts of the public leaderboard:

| Positions | Compared | Same price (within 0.1 %) |
|---|---|---|
| Isolated margin | 20 | 20 |
| Cross margin, standard account | 32 | 32 |
| Cross margin, unified account | 72 | 61 |

On the first two lines the difference is below 0.000001 %. With a unified account, the account value is the total USDC balance;
the 11 other positions hold collateral in other assets. Run it again with [`verify.mjs`](verify.mjs) (Node 18+, read-only, public data).

## Maximum leverage and maintenance margin of every Hyperliquid market (2027-01-02)

360 markets. Markets followed by a name in brackets, like `NVDA (xyz)`, are builder-deployed perps (HIP-3).

### Crypto (177)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| BTC | Bitcoin | 40x | 1.25 % | cross or isolated |
| ETH | Ethereum | 25x | 2 % | cross or isolated |
| ZEC | — | 10x | 5 % | cross or isolated |
| HYPE | Hyperliquid | 10x | 5 % | cross or isolated |
| SOL | Solana | 20x | 2.5 % | cross or isolated |
| NEAR | NEAR | 10x | 5 % | cross or isolated |
| PUMP | Pump.fun | 10x | 5 % | cross or isolated |
| VVV | — | 3x | 16.67 % | cross or isolated |
| XRP | XRP | 20x | 2.5 % | cross or isolated |
| ENA | Ethena | 10x | 5 % | cross or isolated |
| TAO | Bittensor | 5x | 10 % | cross or isolated |
| STRK | Starknet | 5x | 10 % | cross or isolated |
| LIT | — | 5x | 10 % | cross or isolated |
| WLD | Worldcoin | 10x | 5 % | cross or isolated |
| XMR | — | 5x | 10 % | cross or isolated |
| FARTCOIN | Fartcoin | 5x | 10 % | cross or isolated |
| UNI | Uniswap | 10x | 5 % | cross or isolated |
| ADA | Cardano | 10x | 5 % | cross or isolated |
| DOGE | Dogecoin | 10x | 5 % | cross or isolated |
| ONDO | Ondo | 10x | 5 % | cross or isolated |
| LINK | Chainlink | 10x | 5 % | cross or isolated |
| SUI | Sui | 10x | 5 % | cross or isolated |
| kPEPE | Pepe (×1000) | 10x | 5 % | cross or isolated |
| AAVE | Aave | 10x | 5 % | cross or isolated |
| BNB | BNB | 10x | 5 % | cross or isolated |
| AVAX | Avalanche | 10x | 5 % | cross or isolated |
| ARB | Arbitrum | 10x | 5 % | cross or isolated |
| BANANA | — | 3x | 16.67 % | cross or isolated |
| AVNT | — | 5x | 10 % | cross or isolated |
| POPCAT | Popcat | 3x | 16.67 % | cross or isolated |
| XPL | — | 5x | 10 % | cross or isolated |
| ZRO | LayerZero | 5x | 10 % | cross or isolated |
| LTC | Litecoin | 10x | 5 % | cross or isolated |
| PENGU | — | 5x | 10 % | cross or isolated |
| GRAM | — | 5x | 10 % | cross or isolated |
| USELESS | — | 3x | 16.67 % | cross or isolated |
| TRX | Tron | 10x | 5 % | cross or isolated |
| ETHFI | — | 5x | 10 % | cross or isolated |
| TRUMP | Official Trump | 10x | 5 % | cross or isolated |
| INJ | Injective | 5x | 10 % | cross or isolated |
| BCH | Bitcoin Cash | 10x | 5 % | cross or isolated |
| CASHCAT | — | 3x | 16.67 % | cross or isolated |
| ALGO | — | 5x | 10 % | cross or isolated |
| DASH | — | 5x | 10 % | cross or isolated |
| AERO | Aerodrome | 3x | 16.67 % | cross or isolated |
| ICP | — | 5x | 10 % | cross or isolated |
| XLM | Stellar | 5x | 10 % | cross or isolated |
| JUP | Jupiter | 10x | 5 % | cross or isolated |
| CRV | Curve | 10x | 5 % | cross or isolated |
| WLFI | — | 5x | 10 % | cross or isolated |
| HBAR | Hedera | 5x | 10 % | cross or isolated |
| kSHIB | Shiba Inu (×1000) | 10x | 5 % | cross or isolated |
| MON | — | 5x | 10 % | cross or isolated |
| GRASS | — | 3x | 16.67 % | cross or isolated |
| PAXG | PAX Gold | 10x | 5 % | cross or isolated |
| TIA | Celestia | 5x | 10 % | cross or isolated |
| TURBO | — | 3x | 16.67 % | cross or isolated |
| PONS | — | 3x | 16.67 % | cross or isolated |
| INIT | — | 3x | 16.67 % | cross or isolated |
| APT | Aptos | 10x | 5 % | cross or isolated |
| ASTER | Aster | 5x | 10 % | cross or isolated |
| ATOM | Cosmos | 5x | 10 % | cross or isolated |
| FET | Fetch.ai | 5x | 10 % | cross or isolated |
| EIGEN | — | 5x | 10 % | cross or isolated |
| DOT | Polkadot | 10x | 5 % | cross or isolated |
| XTEN | — | 3x | 16.67 % | cross or isolated |
| FIL | Filecoin | 5x | 10 % | cross or isolated |
| SPX | — | 5x | 10 % | cross or isolated |
| WIF | dogwifhat | 5x | 10 % | cross or isolated |
| CC | — | 3x | 16.67 % | cross or isolated |
| FOGO | — | 3x | 16.67 % | cross or isolated |
| PURR | — | 3x | 16.67 % | cross or isolated |
| MORPHO | — | 5x | 10 % | cross or isolated |
| PENDLE | Pendle | 5x | 10 % | cross or isolated |
| ZK | ZKsync | 5x | 10 % | cross or isolated |
| CHIP | — | 3x | 16.67 % | cross or isolated |
| RENDER | Render | 5x | 10 % | cross or isolated |
| ORDI | — | 3x | 16.67 % | cross or isolated |
| SKY | — | 3x | 16.67 % | cross or isolated |
| LDO | Lido | 5x | 10 % | cross or isolated |
| OP | Optimism | 5x | 10 % | cross or isolated |
| MINA | — | 3x | 16.67 % | cross or isolated |
| MET | — | 3x | 16.67 % | cross or isolated |
| STX | — | 5x | 10 % | cross or isolated |
| SEI | Sei | 5x | 10 % | cross or isolated |
| GALA | — | 3x | 16.67 % | cross or isolated |
| MEME | — | 3x | 16.67 % | cross or isolated |
| VIRTUAL | Virtuals | 5x | 10 % | cross or isolated |
| RESOLV | — | 3x | 16.67 % | cross or isolated |
| kBONK | Bonk (×1000) | 10x | 5 % | cross or isolated |
| KAS | — | 3x | 16.67 % | cross or isolated |
| CAKE | — | 3x | 16.67 % | cross or isolated |
| PYTH | — | 5x | 10 % | cross or isolated |
| BIGTIME | — | 3x | 16.67 % | cross or isolated |
| ZEN | — | 5x | 10 % | cross or isolated |
| POL | — | 5x | 10 % | cross or isolated |
| MNT | — | 5x | 10 % | cross or isolated |
| KAITO | — | 5x | 10 % | cross or isolated |
| ETC | — | 5x | 10 % | cross or isolated |
| 2Z | — | 3x | 16.67 % | cross or isolated |
| RUNE | — | 5x | 10 % | cross or isolated |
| W | — | 5x | 10 % | cross or isolated |
| COMP | — | 5x | 10 % | cross or isolated |
| APE | — | 5x | 10 % | cross or isolated |
| AR | — | 5x | 10 % | cross or isolated |
| ZETA | — | 3x | 16.67 % | cross or isolated |
| PROVE | — | 3x | 16.67 % | cross or isolated |
| 0G | — | 3x | 16.67 % | cross or isolated |
| BIO | — | 3x | 16.67 % | cross or isolated |
| HEMI | — | 3x | 16.67 % | cross or isolated |
| JTO | — | 5x | 10 % | cross or isolated |
| ZORA | — | 3x | 16.67 % | cross or isolated |
| IMX | — | 5x | 10 % | cross or isolated |
| GOAT | — | 3x | 16.67 % | cross or isolated |
| USUAL | — | 3x | 16.67 % | cross or isolated |
| BERA | Berachain | 5x | 10 % | cross or isolated |
| MEGA | — | 3x | 16.67 % | cross or isolated |
| LAYER | — | 3x | 16.67 % | cross or isolated |
| NIL | — | 3x | 16.67 % | cross or isolated |
| SUSHI | — | 3x | 16.67 % | cross or isolated |
| SAND | — | 5x | 10 % | cross or isolated |
| S | — | 5x | 10 % | cross or isolated |
| BSV | — | 3x | 16.67 % | cross or isolated |
| MELANIA | — | 3x | 16.67 % | cross or isolated |
| GRIFFAIN | — | 3x | 16.67 % | cross or isolated |
| SYRUP | — | 3x | 16.67 % | cross or isolated |
| BOME | — | 3x | 16.67 % | cross or isolated |
| TRB | — | 3x | 16.67 % | cross or isolated |
| MOVE | — | 3x | 16.67 % | cross or isolated |
| MOODENG | — | 3x | 16.67 % | cross or isolated |
| IO | — | 3x | 16.67 % | cross or isolated |
| DYM | — | 3x | 16.67 % | cross or isolated |
| LINEA | — | 3x | 16.67 % | cross or isolated |
| XAI | — | 3x | 16.67 % | cross or isolated |
| BLUR | — | 3x | 16.67 % | cross or isolated |
| ACE | — | 3x | 16.67 % | cross or isolated |
| SUPER | — | 3x | 16.67 % | cross or isolated |
| REZ | — | 3x | 16.67 % | cross or isolated |
| NOT | — | 3x | 16.67 % | cross or isolated |
| IOTA | — | 3x | 16.67 % | cross or isolated |
| kFLOKI | — | 5x | 10 % | cross or isolated |
| kLUNC | — | 3x | 16.67 % | cross or isolated |
| STBL | — | 3x | 16.67 % | cross or isolated |
| SNX | — | 3x | 16.67 % | cross or isolated |
| AIXBT | — | 3x | 16.67 % | cross or isolated |
| SAGA | — | 3x | 16.67 % | cross or isolated |
| AXS | — | 5x | 10 % | cross or isolated |
| BABY | — | 3x | 16.67 % | cross or isolated |
| NEO | — | 5x | 10 % | cross or isolated |
| SKR | — | 3x | 16.67 % | cross or isolated |
| ME | — | 3x | 16.67 % | cross or isolated |
| HYPER | — | 3x | 16.67 % | cross or isolated |
| UMA | — | 3x | 16.67 % | cross or isolated |
| TNSR | — | 3x | 16.67 % | cross or isolated |
| RSR | — | 3x | 16.67 % | cross or isolated |
| BRETT | — | 3x | 16.67 % | cross or isolated |
| CFX | — | 5x | 10 % | cross or isolated |
| ALT | — | 3x | 16.67 % | cross or isolated |
| DYDX | — | 5x | 10 % | cross or isolated |
| STABLE | — | 3x | 16.67 % | cross or isolated |
| CELO | — | 3x | 16.67 % | cross or isolated |
| GMX | — | 3x | 16.67 % | cross or isolated |
| ENS | — | 5x | 10 % | cross or isolated |
| GMT | — | 3x | 16.67 % | cross or isolated |
| kNEIRO | — | 3x | 16.67 % | cross or isolated |
| AZTEC | — | 3x | 16.67 % | cross or isolated |
| ANIME | — | 3x | 16.67 % | cross or isolated |
| SOPH | — | 3x | 16.67 % | cross or isolated |
| GAS | — | 3x | 16.67 % | cross or isolated |
| YGG | — | 3x | 16.67 % | cross or isolated |
| POLYX | — | 3x | 16.67 % | cross or isolated |
| PEOPLE | — | 3x | 16.67 % | cross or isolated |
| MERL | — | 3x | 16.67 % | cross or isolated |
| NXPC | — | 3x | 16.67 % | cross or isolated |
| WCT | — | 3x | 16.67 % | cross or isolated |
| MANTA | — | 3x | 16.67 % | cross or isolated |
| HMSTR | — | 3x | 16.67 % | cross or isolated |

### Stocks (141)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| ANT (xyz) | — | 10x | 5 % | cross or isolated |
| NVDA (xyz) | Nvidia | 10x | 5 % | cross or isolated |
| SPCX (xyz) | SpaceX | 20x | 2.5 % | cross or isolated |
| SOXL (xyz) | — | 10x | 5 % | isolated only |
| SKHX (xyz) | SK Hynix | 10x | 5 % | cross or isolated |
| MU (xyz) | Micron | 10x | 5 % | cross or isolated |
| GOOGL (xyz) | Alphabet | 20x | 2.5 % | cross or isolated |
| SNDK (xyz) | Sandisk | 10x | 5 % | cross or isolated |
| NBIS (xyz) | Nebius | 10x | 5 % | isolated only |
| TSLA (xyz) | Tesla | 20x | 2.5 % | cross or isolated |
| SKHY (xyz) | — | 10x | 5 % | cross or isolated |
| DRAM (xyz) | — | 20x | 2.5 % | cross or isolated |
| CRCL (xyz) | Circle | 10x | 5 % | cross or isolated |
| AMZN (xyz) | Amazon | 20x | 2.5 % | cross or isolated |
| SMSN (xyz) | Samsung Electronics | 10x | 5 % | isolated only |
| MSTR (xyz) | Strategy (MicroStrategy) | 10x | 5 % | isolated only |
| IREN (xyz) | — | 10x | 5 % | isolated only |
| AAPL (xyz) | Apple | 20x | 2.5 % | cross or isolated |
| META (xyz) | Meta | 20x | 2.5 % | cross or isolated |
| INTC (xyz) | Intel | 10x | 5 % | cross or isolated |
| PLTR (xyz) | Palantir | 10x | 5 % | isolated only |
| KORU (xyz) | — | 10x | 5 % | isolated only |
| MSFT (xyz) | Microsoft | 20x | 2.5 % | cross or isolated |
| TLT (xyz) | — | 20x | 2.5 % | isolated only |
| AMD (xyz) | AMD | 10x | 5 % | isolated only |
| COIN (xyz) | Coinbase | 10x | 5 % | isolated only |
| NET (xyz) | — | 10x | 5 % | isolated only |
| AVGO (xyz) | Broadcom | 10x | 5 % | isolated only |
| SOXS (xyz) | — | 10x | 5 % | isolated only |
| ORCL (xyz) | — | 10x | 5 % | isolated only |
| TSM (xyz) | — | 10x | 5 % | isolated only |
| MRVL (xyz) | — | 10x | 5 % | isolated only |
| SNXX (xyz) | — | 10x | 5 % | isolated only |
| CBRS (xyz) | — | 10x | 5 % | isolated only |
| HOOD (xyz) | Robinhood | 10x | 5 % | isolated only |
| PURRDAT (xyz) | — | 10x | 5 % | isolated only |
| USAR (xyz) | — | 10x | 5 % | isolated only |
| BE (xyz) | — | 10x | 5 % | isolated only |
| PANW (xyz) | — | 10x | 5 % | isolated only |
| CRWV (xyz) | — | 10x | 5 % | isolated only |
| BMNR (xyz) | — | 10x | 5 % | isolated only |
| MINIMAX (xyz) | MiniMax | 10x | 5 % | isolated only |
| WDC (xyz) | — | 10x | 5 % | isolated only |
| NFLX (xyz) | Netflix | 10x | 5 % | isolated only |
| ARM (xyz) | — | 10x | 5 % | isolated only |
| AMAT (xyz) | — | 10x | 5 % | isolated only |
| AAOI (xyz) | — | 10x | 5 % | isolated only |
| XLE (xyz) | — | 20x | 2.5 % | isolated only |
| UNITREE (xyz) | Unitree | 10x | 5 % | isolated only |
| LRCX (xyz) | Lam Research | 10x | 5 % | isolated only |
| LITE (xyz) | — | 10x | 5 % | isolated only |
| ZHIPU (xyz) | Zhipu AI | 10x | 5 % | isolated only |
| SMH (xyz) | — | 20x | 2.5 % | isolated only |
| BABA (xyz) | Alibaba | 10x | 5 % | isolated only |
| TQQQ (xyz) | — | 10x | 5 % | isolated only |
| RKLB (xyz) | — | 10x | 5 % | isolated only |
| CXMT (xyz) | CXMT | 10x | 5 % | isolated only |
| SSI (xyz) | — | 5x | 10 % | isolated only |
| MUU (xyz) | — | 10x | 5 % | isolated only |
| CRWD (xyz) | — | 10x | 5 % | isolated only |
| HIMS (xyz) | — | 10x | 5 % | isolated only |
| ASML (xyz) | — | 10x | 5 % | isolated only |
| KIOXIA (xyz) | — | 10x | 5 % | isolated only |
| STRC (xyz) | — | 10x | 5 % | isolated only |
| LYTE (xyz) | — | 10x | 5 % | isolated only |
| DELL (xyz) | — | 10x | 5 % | isolated only |
| BB (xyz) | — | 10x | 5 % | isolated only |
| LLY (xyz) | — | 10x | 5 % | isolated only |
| SHAZ (xyz) | — | 10x | 5 % | isolated only |
| KRAKEN (xyz) | — | 5x | 10 % | isolated only |
| GIGADEV (xyz) | — | 10x | 5 % | isolated only |
| BOT (xyz) | — | 10x | 5 % | isolated only |
| RBLX (xyz) | — | 10x | 5 % | isolated only |
| QCOM (xyz) | — | 10x | 5 % | isolated only |
| COHR (para) | Coherent | 10x | 5 % | isolated only |
| CVX (xyz) | — | 10x | 5 % | isolated only |
| GLW (xyz) | Corning | 10x | 5 % | isolated only |
| MRNA (xyz) | — | 10x | 5 % | isolated only |
| CRDO (para) | Credo | 10x | 5 % | isolated only |
| XBI (xyz) | — | 10x | 5 % | isolated only |
| QNT (xyz) | — | 10x | 5 % | isolated only |
| MELI (para) | — | 10x | 5 % | isolated only |
| NOW (xyz) | — | 10x | 5 % | isolated only |
| GEV (xyz) | — | 10x | 5 % | isolated only |
| GME (xyz) | — | 10x | 5 % | isolated only |
| COST (xyz) | — | 20x | 2.5 % | isolated only |
| KSTR (xyz) | — | 10x | 5 % | isolated only |
| CRUSOE (xyz) | — | 5x | 10 % | isolated only |
| MAGS (xyz) | — | 10x | 5 % | isolated only |
| GPRO (io) | GoPro | 5x | 10 % | isolated only |
| EWZ (xyz) | — | 20x | 2.5 % | isolated only |
| TER (para) | — | 10x | 5 % | isolated only |
| SMCI (para) | Super Micro | 10x | 5 % | isolated only |
| HYUNDAI (xyz) | — | 10x | 5 % | isolated only |
| HO (xyz) | — | 10x | 5 % | isolated only |
| SOFTBANK (xyz) | — | 10x | 5 % | isolated only |
| IBM (xyz) | — | 10x | 5 % | isolated only |
| SNOW (xyz) | — | 10x | 5 % | isolated only |
| COGNITION (xyz) | — | 5x | 10 % | isolated only |
| WULF (xyz) | — | 10x | 5 % | isolated only |
| IONQ (io) | IonQ | 10x | 5 % | isolated only |
| TTWO (xyz) | — | 10x | 5 % | isolated only |
| EWT (xyz) | — | 20x | 2.5 % | isolated only |
| NCLD (xyz) | — | 10x | 5 % | isolated only |
| RIVN (xyz) | — | 10x | 5 % | isolated only |
| RDDT (xyz) | — | 10x | 5 % | isolated only |
| OPENAI (xyz) | — | 5x | 10 % | isolated only |
| NOK (xyz) | — | 10x | 5 % | isolated only |
| CIFR (para) | — | 10x | 5 % | isolated only |
| TWST (xyz) | — | 10x | 5 % | isolated only |
| EWJ (xyz) | — | 20x | 2.5 % | isolated only |
| CIEN (para) | — | 10x | 5 % | isolated only |
| KALSHI (xyz) | — | 5x | 10 % | isolated only |
| ADVANTEST (xyz) | — | 10x | 5 % | isolated only |
| DKNG (xyz) | — | 10x | 5 % | isolated only |
| IGV (para) | — | 10x | 5 % | isolated only |
| NIFTY (xyz) | — | 20x | 2.5 % | isolated only |
| BX (xyz) | — | 10x | 5 % | isolated only |
| VST (para) | — | 10x | 5 % | isolated only |
| TENCENT (xyz) | — | 10x | 5 % | isolated only |
| U (xyz) | — | 10x | 5 % | isolated only |
| CAMBRICON (xyz) | — | 10x | 5 % | isolated only |
| RAMP (xyz) | — | 5x | 10 % | isolated only |
| KRE (xyz) | — | 10x | 5 % | isolated only |
| PERP (xyz) | — | 5x | 10 % | isolated only |
| URNM (xyz) | — | 10x | 5 % | isolated only |
| THINK (xyz) | — | 5x | 10 % | isolated only |
| REVOLUT (xyz) | — | 5x | 10 % | isolated only |
| APP (xyz) | — | 10x | 5 % | isolated only |
| JIO (xyz) | — | 10x | 5 % | isolated only |
| BIRD (xyz) | — | 10x | 5 % | isolated only |
| ACN (xyz) | — | 10x | 5 % | isolated only |
| ZM (xyz) | — | 10x | 5 % | isolated only |
| UMC (xyz) | — | 10x | 5 % | isolated only |
| SOFI (para) | — | 10x | 5 % | isolated only |
| EBAY (xyz) | — | 10x | 5 % | isolated only |
| NU (xyz) | — | 10x | 5 % | isolated only |
| IBIDEN (xyz) | — | 10x | 5 % | isolated only |
| ICE (xyz) | — | 10x | 5 % | isolated only |
| AMEC (xyz) | — | 10x | 5 % | isolated only |
| RELIANCE (xyz) | — | 10x | 5 % | isolated only |

### Indices (16)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| XYZ100 (xyz) | XYZ 100 index | 30x | 1.67 % | cross or isolated |
| SP500 (xyz) | S&P 500 | 50x | 1 % | cross or isolated |
| EWY (xyz) | — | 20x | 2.5 % | isolated only |
| JP225 (xyz) | — | 20x | 2.5 % | isolated only |
| 2Y (para) | — | 20x | 2.5 % | isolated only |
| 10Y (para) | — | 20x | 2.5 % | isolated only |
| KR200 (xyz) | — | 20x | 2.5 % | isolated only |
| DRV (para) | — | 5x | 10 % | isolated only |
| VAR (para) | — | 5x | 10 % | isolated only |
| GDX (para) | — | 10x | 5 % | isolated only |
| 30Y (para) | — | 20x | 2.5 % | isolated only |
| OTHERS (para) | — | 10x | 5 % | cross or isolated |
| HYPE2 (para) | — | 3x | 16.67 % | cross or isolated |
| TOTAL2 (para) | — | 20x | 2.5 % | cross or isolated |
| BTCD (para) | — | 20x | 2.5 % | cross or isolated |
| TREAD (para) | — | 5x | 10 % | isolated only |

### Commodities (8)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| CL (xyz) | WTI crude oil | 20x | 2.5 % | cross or isolated |
| BRENTOIL (xyz) | Brent crude oil | 20x | 2.5 % | cross or isolated |
| SILVER (xyz) | Silver | 25x | 2 % | cross or isolated |
| GOLD (xyz) | Gold | 25x | 2 % | cross or isolated |
| NATGAS (xyz) | Natural gas | 10x | 5 % | isolated only |
| PLATINUM (xyz) | Platinum | 20x | 2.5 % | isolated only |
| COPPER (xyz) | Copper | 20x | 2.5 % | isolated only |
| PALLADIUM (xyz) | — | 20x | 2.5 % | isolated only |

### Currencies (3)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| EUR (xyz) | Euro | 50x | 1 % | isolated only |
| JPY (xyz) | Dollar/yen | 50x | 1 % | isolated only |
| GBP (xyz) | British pound | 50x | 1 % | isolated only |

### Pre-IPO (15)

| Market | Name | Max leverage | Maintenance margin | Margin mode |
|---|---|---|---|---|
| ANTH (io) | Anthropic | 15x | 3.33 % | cross or isolated |
| PRL (io) | — | 3x | 16.67 % | isolated only |
| OAI (io) | OpenAI | 6x | 8.33 % | cross or isolated |
| ANDURIL (io) | — | 6x | 8.33 % | isolated only |
| NVDL (io) | — | 15x | 3.33 % | isolated only |
| LMT (io) | — | 10x | 5 % | isolated only |
| KRAK (io) | — | 6x | 8.33 % | isolated only |
| STRIPE (xyz) | — | 5x | 10 % | isolated only |
| POLY (io) | — | 6x | 8.33 % | isolated only |
| UVXY (io) | — | 3x | 16.67 % | isolated only |
| XIAOMI (io) | — | 10x | 5 % | isolated only |
| KLSH (io) | — | 6x | 8.33 % | isolated only |
| SHEIN (xyz) | Shein | 10x | 5 % | isolated only |
| TCNT (io) | — | 10x | 5 % | isolated only |
| BA (io) | — | 10x | 5 % | isolated only |

## Files

- [`index.html`](index.html) and [`fr/index.html`](fr/index.html) — the calculator: one static page, no dependency, no tracking.
- [`data/markets.json`](data/markets.json) — symbol, name, category, maximum leverage, margin mode, price and funding of each market.
- [`verify.mjs`](verify.mjs) — compares the formula with the liquidation prices Hyperliquid reports on live positions.

## License

Code: MIT. Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), attribution StratiDex (stratidex.io).

---

Trade any of these markets with the side and the leverage prefilled: the calculator's button opens
[StratiDex](https://app.stratidex.io/?l=s-ghcalc) in your browser. Related data:
[long/short ratio of profitable Hyperliquid traders](https://github.com/stratidex/hyperliquid-long-short-ratio) ·
[how many Hyperliquid traders make money](https://github.com/stratidex/hyperliquid-trader-stats).

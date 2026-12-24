// Compares the liquidation formula of this calculator with the liquidation price Hyperliquid itself reports
// (clearinghouseState -> assetPositions[].position.liquidationPx) on live positions of mid-sized accounts
// taken from the public leaderboard. Read-only, public data, no address printed.
// Usage: node verify.mjs            (Node 18+)
//
//   liq_price = price - side * margin_available / position_size / (1 - l * side)
//   l = 1 / (2 * max_leverage), side = 1 (long) or -1 (short)
//   margin_available = isolated margin - maintenance margin          (isolated)
//                    = account value   - maintenance margin of all cross positions   (cross)
//   account value    = perp account value (standard account) or total USDC balance (unified account)

const API = 'https://api.hyperliquid.xyz/info';
const info = async (body) => {
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};
const num = (x) => { const v = Number(x); return Number.isFinite(v) ? v : null; };
const SAMPLE = 140;

const meta = await info({ type: 'meta' });
const maxLeverage = new Map(meta.universe.map((u) => [u.name, Number(u.maxLeverage)]));
const board = await (await fetch('https://stats-data.hyperliquid.xyz/Mainnet/leaderboard', { signal: AbortSignal.timeout(180_000) })).json();
const midSized = (board.leaderboardRows || []).filter((r) => { const v = num(r.accountValue) || 0; return v > 20_000 && v < 300_000; });
const step = Math.max(1, Math.floor(midSized.length / SAMPLE));
const accounts = midSized.filter((_, i) => i % step === 0).slice(0, SAMPLE);

const rows = [];
for (const account of accounts) {
  let state;
  try { state = await info({ type: 'clearinghouseState', user: account.ethAddress }); } catch { continue; }
  const positions = (state.assetPositions || []).map((p) => p.position).filter((p) => p && num(p.szi));
  if (!positions.length) continue;
  const hasCross = positions.some((p) => p.leverage?.type === 'cross');
  let usdc = 0, mode = 'default';
  if (hasCross) {
    try { const spot = await info({ type: 'spotClearinghouseState', user: account.ethAddress }); usdc = num((spot.balances || []).find((b) => b.coin === 'USDC')?.total) || 0; } catch {}
    try { mode = await info({ type: 'userAbstraction', user: account.ethAddress }); } catch {}
  }
  const unified = mode === 'unifiedAccount';
  for (const p of positions) {
    const max = maxLeverage.get(p.coin); const size = Math.abs(num(p.szi)); const price = num(p.positionValue) / size;
    if (!max || !price) continue;
    const side = num(p.szi) > 0 ? 1 : -1; const l = 1 / (2 * max); const isolated = p.leverage?.type === 'isolated';
    const available = isolated
      ? num(p.marginUsed) - size * price * l
      : (unified ? usdc : num(state.crossMarginSummary.accountValue)) - num(state.crossMaintenanceMarginUsed);
    const computed = price - side * available / size / (1 - l * side);
    const reported = num(p.liquidationPx);
    // a null or zero reported price means "no liquidation price": the formula must then give zero or less
    const error = reported ? Math.abs(computed - reported) / reported : (computed > 0 ? Infinity : 0);
    rows.push({ group: isolated ? 'isolated' : mode === 'portfolioMargin' ? 'cross, portfolio margin' : unified ? 'cross, unified account' : 'cross, standard account', error });
  }
  await new Promise((done) => setTimeout(done, 120));
}

const groups = {};
for (const r of rows) { const g = (groups[r.group] ||= { compared: 0, within01pct: 0, worstMatched: 0 }); g.compared += 1; if (r.error < 0.001) { g.within01pct += 1; g.worstMatched = Math.max(g.worstMatched, r.error); } }
console.table(Object.fromEntries(Object.entries(groups).map(([k, g]) => [k, { compared: g.compared, 'same price (within 0.1 %)': g.within01pct, 'largest difference among them': `${(g.worstMatched * 100).toExponential(1)} %` }])));

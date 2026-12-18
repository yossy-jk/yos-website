export interface Result {
  grossYield: number
  netYield: number
  annualGross: number
  annualNet: number
  monthlyNet: number
  weeklyEffective: number
  weeklyBreakEven: number
  annualMgmtFee: number
}

export function calculate(
  price: number,
  weeklyRent: number,
  outgoings: number,
  vacancyPct: number,
  mgmtFeePct: number
): Result | null {
  if (![price, weeklyRent, outgoings, vacancyPct, mgmtFeePct].every(Number.isFinite) || price <= 0 || weeklyRent <= 0 || outgoings < 0 || vacancyPct < 0 || vacancyPct >= 100 || mgmtFeePct < 0 || mgmtFeePct >= 100) return null
  const vacRate = vacancyPct / 100
  const mgmtRate = mgmtFeePct / 100

  const annualGross = weeklyRent * 52
  const weeklyEffective = weeklyRent * (1 - vacRate)
  const annualEffective = weeklyEffective * 52
  const annualMgmtFee = annualEffective * mgmtRate
  const annualNet = annualEffective - outgoings - annualMgmtFee
  const grossYield = (annualGross / price) * 100
  const netYield = (annualNet / price) * 100
  const monthlyNet = annualNet / 12

  // Break-even weekly rent: where annual net = 0
  // effectiveRent * 52 * (1 - mgmtRate) = outgoings
  // weeklyBreakEven = outgoings / (52 * (1 - mgmtRate) * (1 - vacRate))
  const weeklyBreakEven =
    mgmtRate < 1 && vacRate < 1
      ? outgoings / (52 * (1 - mgmtRate) * (1 - vacRate))
      : 0

  const result = { grossYield, netYield, annualGross, annualNet, monthlyNet, weeklyEffective, weeklyBreakEven, annualMgmtFee }
  return Object.values(result).every(Number.isFinite) ? result : null
}


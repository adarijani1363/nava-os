export interface MarketContext {

  goldTrend:
    | "up"
    | "down"
    | "neutral";

  cryptoTrend:
    | "up"
    | "down"
    | "neutral";

  dollarTrend:
    | "up"
    | "down"
    | "neutral";

  inflationLevel:
    | "low"
    | "medium"
    | "high";

}



export interface MarketAnalysis {

  marketScore: number;

  message: string;

  warnings: string[];

}



export function analyzeMarket(
  market: MarketContext
): MarketAnalysis {


  let score = 50;

  const warnings: string[] = [];



  if (market.goldTrend === "up") {

    score += 10;

  }



  if (market.cryptoTrend === "up") {

    score += 5;

  }



  if (market.cryptoTrend === "up" &&
      market.inflationLevel === "high") {

    warnings.push(
      "Crypto volatility risk increased"
    );

    score -= 10;

  }



  if (market.dollarTrend === "up") {

    warnings.push(
      "Currency pressure detected"
    );

    score -= 5;

  }



  let message = "Market conditions are balanced";


  if (score >= 65) {

    message =
      "Market opportunities detected";

  }


  if (score <= 40) {

    message =
      "Market uncertainty is high";

  }



  return {

    marketScore: score,

    message,

    warnings,

  };

}
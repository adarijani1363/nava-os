export interface ExplainFactor {

  title: string;

  impact:
    | "positive"
    | "negative"
    | "neutral";

  score: number;

  message: string;

}


export interface ExplainResult {

  factors: ExplainFactor[];

  summary: string;

}



export function generateExplainableDecision(

  riskScore: number,

  marketScore: number

): ExplainResult {


  const factors: ExplainFactor[] = [];



  if (riskScore >= 70) {

    factors.push({

      title: "Risk Management",

      impact: "positive",

      score: 20,

      message:
        "Your financial structure supports this decision",

    });

  } else {

    factors.push({

      title: "Risk Management",

      impact: "negative",

      score: -20,

      message:
        "Risk level requires caution",

    });

  }



  if (marketScore >= 60) {

    factors.push({

      title: "Market Condition",

      impact: "positive",

      score: 30,

      message:
        "Market signals are supportive",

    });

  } else {

    factors.push({

      title: "Market Condition",

      impact: "negative",

      score: -20,

      message:
        "Market uncertainty detected",

    });

  }



  return {

    factors,

    summary:
      "NAVA analyzed personal risk and market conditions",

  };

}
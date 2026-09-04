export type RecommendationGoal =
  | "حفظ سرمایه"
  | "رشد سرمایه"
  | "درآمدزایی";

export type RecommendationRisk =
  | "low"
  | "medium"
  | "high";

export type RecommendationAction =
  | "BUY"
  | "WAIT"
  | "AVOID";

export interface RecommendationItem {
  asset: string;
  percentage: number;
}

export interface Recommendation {
  allocation: RecommendationItem[];
  reason: string;
}

export function generateRecommendation(
  goal: RecommendationGoal | string,
  riskLevel: RecommendationRisk,
  decision: RecommendationAction
): Recommendation {

  if (decision === "AVOID") {
    return {
      allocation: [{ asset: "Cash", percentage: 100 }],
      reason:
        "NAVA recommends protecting available capital and avoiding new investment exposure under the current conditions.",
    };
  }

  if (
    decision === "WAIT" &&
    goal !== "حفظ سرمایه"
  ) {
    return {
      allocation: [
        { asset: "Cash", percentage: 60 },
        { asset: "Gold", percentage: 30 },
        { asset: "Stocks", percentage: 10 },
      ],
      reason:
        "NAVA recommends a defensive holding allocation while waiting for conditions that support the selected goal.",
    };
  }

  // ============================================
  // CAPITAL PRESERVATION
  // ============================================

  if (goal === "حفظ سرمایه") {

    if (riskLevel === "low") {
      return {
        allocation: [
          {
            asset: "Cash",
            percentage: 50,
          },
          {
            asset: "Gold",
            percentage: 40,
          },
          {
            asset: "Stocks",
            percentage: 10,
          },
        ],

        reason:
          decision === "WAIT"
            ? "NAVA recommends a defensive allocation because your goal is capital preservation and current conditions do not justify additional risk."
            : "Your capital-preservation goal and low risk profile favor a defensive portfolio focused on Cash and Gold.",
      };
    }

    return {
      allocation: [
        {
          asset: "Cash",
          percentage: 45,
        },
        {
          asset: "Gold",
          percentage: 35,
        },
        {
          asset: "Stocks",
          percentage: 20,
        },
      ],

      reason:
        decision === "WAIT"
          ? "Capital preservation remains the priority, so NAVA is limiting exposure while market conditions require patience."
          : "NAVA is protecting the core of your capital while allowing controlled exposure to growth assets.",
    };
  }

  // ============================================
  // INCOME GENERATION
  // ============================================

  if (goal === "درآمدزایی") {

    if (riskLevel === "low") {
      return {
        allocation: [
          {
            asset: "Cash",
            percentage: 45,
          },
          {
            asset: "Gold",
            percentage: 30,
          },
          {
            asset: "Stocks",
            percentage: 25,
          },
        ],

        reason:
          decision === "WAIT"
            ? "Your income-generation goal is being handled conservatively because your low risk profile favors stability over aggressive growth."
            : "NAVA is balancing income potential with capital stability through Cash, Gold and controlled Stock exposure.",
      };
    }

    if (riskLevel === "high") {
      return {
        allocation: [
          {
            asset: "Stocks",
            percentage: 45,
          },
          {
            asset: "Gold",
            percentage: 25,
          },
          {
            asset: "Cash",
            percentage: 20,
          },
          {
            asset: "Crypto",
            percentage: 10,
          },
        ],

        reason:
          decision === "BUY"
            ? "Your income-generation goal and high risk tolerance allow NAVA to increase exposure to growth assets while maintaining diversification."
            : "Your high risk profile allows a growth-oriented income strategy, but NAVA is waiting for stronger market confirmation before increasing exposure.",
      };
    }

    return {
      allocation: [
        {
          asset: "Stocks",
          percentage: 35,
        },
        {
          asset: "Gold",
          percentage: 30,
        },
        {
          asset: "Cash",
          percentage: 25,
        },
        {
          asset: "Crypto",
          percentage: 10,
        },
      ],

      reason:
        decision === "BUY"
          ? "Your income goal and medium risk profile support a balanced strategy with controlled exposure to growth assets."
          : "NAVA is maintaining a balanced income strategy while waiting for stronger market confirmation.",
    };
  }

  // ============================================
  // CAPITAL GROWTH
  // ============================================

  if (goal === "رشد سرمایه") {

    if (riskLevel === "high") {
      return {
        allocation: [
          {
            asset: "Stocks",
            percentage: 50,
          },
          {
            asset: "Crypto",
            percentage: 25,
          },
          {
            asset: "Gold",
            percentage: 15,
          },
          {
            asset: "Cash",
            percentage: 10,
          },
        ],

        reason:
          decision === "BUY"
            ? "Your growth goal and high risk tolerance support a more aggressive allocation toward Stocks and Crypto."
            : "Your profile supports higher-risk growth assets, but NAVA is waiting for stronger market confirmation before taking aggressive action.",
      };
    }

    if (riskLevel === "low") {
      return {
        allocation: [
          {
            asset: "Stocks",
            percentage: 25,
          },
          {
            asset: "Gold",
            percentage: 40,
          },
          {
            asset: "Cash",
            percentage: 35,
          },
        ],

        reason:
          decision === "WAIT"
            ? "You want capital growth, but your low risk tolerance means NAVA is prioritizing stability and waiting for better conditions."
            : "NAVA is pursuing controlled capital growth while keeping significant protection through Gold and Cash.",
      };
    }

    return {
      allocation: [
        {
          asset: "Stocks",
          percentage: 40,
        },
        {
          asset: "Gold",
          percentage: 30,
        },
        {
          asset: "Cash",
          percentage: 20,
        },
        {
          asset: "Crypto",
          percentage: 10,
        },
      ],

      reason:
        decision === "BUY"
          ? "Your growth goal and medium risk profile support a balanced growth strategy with meaningful Stock exposure."
          : "Your growth-oriented profile is compatible with this allocation, but NAVA recommends patience until market conditions improve.",
    };
  }

  // ============================================
  // SAFETY FALLBACK
  // ============================================

  return {
    allocation: [
      {
        asset: "Cash",
        percentage: 60,
      },
      {
        asset: "Gold",
        percentage: 30,
      },
      {
        asset: "Stocks",
        percentage: 10,
      },
    ],

    reason:
      "NAVA could not fully classify the profile, so a defensive default allocation has been activated.",
  };
}

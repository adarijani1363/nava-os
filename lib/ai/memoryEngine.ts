import type { RecommendationAction as DecisionAction } from "./recommendationEngine";

export interface DecisionMemory {
  riskScore: number | null;
  confidence: number;
  financialHealthScore: number | null;
  decision: DecisionAction;
  date: string;
}

export interface DecisionMemorySnapshot {
  riskScore: number;
  confidence: number;
  financialHealthScore: number;
  decision: DecisionAction;
}

export interface MemoryAnalysis {
  improvement: number;
  message: string;
}

const MEMORY_KEY = "nava-decision-history";

const DEFAULT_MEMORY: DecisionMemory = {
  riskScore: 70,
  confidence: 0,
  financialHealthScore: 70,
  decision: "WAIT",
  date: "",
};

function isDecisionAction(value: unknown): value is DecisionAction {
  return value === "BUY" || value === "WAIT" || value === "AVOID";
}

function parseMemoryEntry(value: unknown): DecisionMemory | null {
  if (!value || typeof value !== "object") return null;

  const entry = value as Record<string, unknown>;

  if (
    typeof entry.riskScore === "number" &&
    typeof entry.confidence === "number" &&
    typeof entry.financialHealthScore === "number" &&
    isDecisionAction(entry.decision) &&
    typeof entry.date === "string"
  ) {
    return {
      riskScore: entry.riskScore,
      confidence: entry.confidence,
      financialHealthScore: entry.financialHealthScore,
      decision: entry.decision,
      date: entry.date,
    };
  }

  // Legacy entries stored confidence under previousRiskScore. Preserve the
  // history without relabeling that value as a real risk or health score.
  if (
    typeof entry.previousRiskScore === "number" &&
    isDecisionAction(entry.previousDecision) &&
    typeof entry.previousDate === "string"
  ) {
    return {
      riskScore: null,
      confidence: entry.previousRiskScore,
      financialHealthScore: null,
      decision: entry.previousDecision,
      date: entry.previousDate,
    };
  }

  return null;
}

export function getDecisionHistory(): DecisionMemory[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(MEMORY_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map(parseMemoryEntry)
      .filter((entry): entry is DecisionMemory => entry !== null);
  } catch {
    return [];
  }
}

export function getFinancialMemory(): DecisionMemory {
  const history = getDecisionHistory();
  return history.at(-1) ?? DEFAULT_MEMORY;
}

export function isSameDecisionSnapshot(
  memory: DecisionMemory | undefined,
  snapshot: DecisionMemorySnapshot
): boolean {
  return Boolean(
    memory &&
    memory.riskScore === snapshot.riskScore &&
    memory.confidence === snapshot.confidence &&
    memory.financialHealthScore === snapshot.financialHealthScore &&
    memory.decision === snapshot.decision
  );
}

export function saveFinancialMemory(snapshot: DecisionMemorySnapshot): boolean {
  if (typeof window === "undefined") return false;

  const history = getDecisionHistory();
  if (isSameDecisionSnapshot(history.at(-1), snapshot)) return false;

  const newMemory: DecisionMemory = {
    ...snapshot,
    date: new Date().toISOString(),
  };

  localStorage.setItem(
    MEMORY_KEY,
    JSON.stringify([...history, newMemory].slice(-10))
  );
  return true;
}

export function analyzeMemory(
  currentFinancialHealthScore: number,
  memory: DecisionMemory,
  history: DecisionMemory[] = []
): MemoryAnalysis {
  const previousScore = memory.financialHealthScore;
  const improvement = previousScore === null
    ? 0
    : currentFinancialHealthScore - previousScore;

  const recentScores = history
    .slice(-3)
    .map((item) => item.financialHealthScore)
    .filter((score): score is number => score !== null);

  if (recentScores.length < 2) {
    return {
      improvement,
      message: improvement > 0
        ? "Your financial condition improved"
        : improvement < 0
          ? "Your financial condition needs attention"
          : "Your financial condition is stable",
    };
  }

  const averageScore = recentScores.reduce((sum, score) => sum + score, 0)
    / recentScores.length;
  const scoreTrend = currentFinancialHealthScore - averageScore;

  if (scoreTrend >= 10) {
    return {
      improvement,
      message: "Your financial condition is improving compared with your recent history",
    };
  }

  if (scoreTrend <= -10) {
    return {
      improvement,
      message: "Your financial condition has weakened compared with your recent history",
    };
  }

  return {
    improvement,
    message: "Your financial condition is relatively stable compared with recent history",
  };
}

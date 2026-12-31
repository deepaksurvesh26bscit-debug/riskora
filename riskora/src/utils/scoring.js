import { ASSESSMENT_ITEMS, CATEGORIES, PROPERTY_TYPES } from '../data/assessmentData';

const STATUS_SCORE_FACTOR = {
  safe: 1.0,
  attention: 0.45,
  risk: 0.0,
  na: null,
};

export function getEffectiveStatus(response) {
  if (!response) return 'safe';
  if (response.mitigated && (response.status === 'risk' || response.status === 'attention')) {
    return 'safe';
  }
  return response.status || 'safe';
}

export function getRiskGrade(score) {
  if (score >= 85) {
    return {
      label: 'Low Risk',
      badge: 'Optimal',
      colorToken: 'var(--risk-low)',
      bgToken: 'var(--risk-low-bg)',
      summary: 'Your home demonstrates strong baseline safety with minimal urgent exposures.',
    };
  }
  if (score >= 68) {
    return {
      label: 'Moderate Risk',
      badge: 'Manageable',
      colorToken: 'var(--risk-moderate)',
      bgToken: 'var(--risk-moderate-bg)',
      summary: 'Solid foundation, though targeted maintenance will meaningfully lower exposure.',
    };
  }
  if (score >= 45) {
    return {
      label: 'Elevated Risk',
      badge: 'Action Needed',
      colorToken: 'var(--risk-high)',
      bgToken: 'var(--risk-high-bg)',
      summary: 'Several high-impact vulnerabilities need prompt remediation.',
    };
  }
  return {
    label: 'Critical Risk',
    badge: 'Urgent',
    colorToken: 'var(--risk-critical)',
    bgToken: 'var(--risk-critical-bg)',
    summary: 'Immediate attention required on critical life-safety or structural items.',
  };
}

export function calculateAssessmentScore(assessment) {
  const { responses = {}, hazards = [], propertyType = 'single-family' } = assessment;
  const propMeta = PROPERTY_TYPES.find((p) => p.id === propertyType) || PROPERTY_TYPES[0];

  let totalWeightedEarned = 0;
  let totalWeightedPossible = 0;

  const categoryStats = {};
  CATEGORIES.forEach((cat) => {
    categoryStats[cat.id] = {
      ...cat,
      earned: 0,
      possible: 0,
      score: 100,
      safeCount: 0,
      attentionCount: 0,
      riskCount: 0,
      naCount: 0,
      totalItems: 0,
    };
  });

  const actionItems = [];

  ASSESSMENT_ITEMS.forEach((item) => {
    const resp = responses[item.id] || { status: 'safe', note: '', mitigated: false };
    const rawStatus = resp.status || 'safe';
    const effectiveStatus = getEffectiveStatus(resp);
    const catStat = categoryStats[item.categoryId];
    catStat.totalItems += 1;

    if (effectiveStatus === 'na') {
      catStat.naCount += 1;
      return;
    }

    if (effectiveStatus === 'safe') catStat.safeCount += 1;
    if (effectiveStatus === 'attention') catStat.attentionCount += 1;
    if (effectiveStatus === 'risk') catStat.riskCount += 1;

    const matchingHazards = item.hazardTags.filter((tag) => hazards.includes(tag));
    const hazardMultiplier = matchingHazards.length > 0 ? 1.25 : 1.0;
    const categoryWeight = catStat.weight;

    const possiblePts = item.maxPoints * hazardMultiplier * categoryWeight;
    const factor = STATUS_SCORE_FACTOR[effectiveStatus] ?? 1.0;
    const earnedPts = possiblePts * factor;

    catStat.possible += possiblePts;
    catStat.earned += earnedPts;

    totalWeightedPossible += possiblePts;
    totalWeightedEarned += earnedPts;

    if (rawStatus === 'risk' || rawStatus === 'attention') {
      const potentialGain = possiblePts * (1 - factor);
      actionItems.push({
        ...item,
        rawStatus,
        mitigated: Boolean(resp.mitigated),
        note: resp.note || '',
        matchingHazards,
        potentialGain: Math.round(potentialGain * 10) / 10,
        priorityRank:
          (rawStatus === 'risk' ? 100 : 40) +
          (item.severity === 'critical' ? 30 : item.severity === 'high' ? 20 : 10) +
          matchingHazards.length * 15,
      });
    }
  });

  Object.values(categoryStats).forEach((stat) => {
    stat.score = stat.possible > 0 ? Math.round((stat.earned / stat.possible) * 100) : 100;
  });

  // Subtle property-type calibration only when there is unmitigated risk
  const rawOverall = totalWeightedPossible > 0 ? (totalWeightedEarned / totalWeightedPossible) * 100 : 100;
  const riskGap = 100 - rawOverall;
  const calibratedScore = Math.max(0, Math.min(100, Math.round(100 - riskGap * propMeta.baseModifier)));

  actionItems.sort((a, b) => {
    if (a.mitigated !== b.mitigated) return a.mitigated ? 1 : -1;
    return b.priorityRank - a.priorityRank;
  });

  const allCounts = Object.values(categoryStats).reduce(
    (acc, c) => ({
      safe: acc.safe + c.safeCount,
      attention: acc.attention + c.attentionCount,
      risk: acc.risk + c.riskCount,
      na: acc.na + c.naCount,
    }),
    { safe: 0, attention: 0, risk: 0, na: 0 }
  );

  return {
    overallScore: calibratedScore,
    grade: getRiskGrade(calibratedScore),
    categoryStats: Object.values(categoryStats),
    actionItems,
    counts: allCounts,
  };
}

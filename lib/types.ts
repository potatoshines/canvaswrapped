// ── Shape of the final object returned by /api/analytics ─────────────────────
export type AnalyticsData = {
  student_name: string | null
  semester_name: string | null
  analytics: {
    crossCourse: {
      bestClass: string | null
      worstClass: string | null
      overallAvgScore: number | null
      totalClutch: number
      totalLate: number
    }
    courses: Array<{
      courseName: string
      overallAvgScore: number | null
      lateRate: number
      latestLateMinutes: number | null
      averageLateMinutes: number | null
      lateSubmissionCount: number
      earliestSubmissionMinutes: number | null
      closestToDeadlineMinutes: number | null
      clutchSubmissionCount: number
      trend: number | null
      aboveClassCount: number
      belowClassCount: number
      avgVsClassDelta: number | null
      percentileVsClass: number | null
    }>
  }
  persona: {
    archetype: string
    stats: {
      clutch: number
      highScorer: number
      speedster: number
      consistency: number
      risk: number
    }
    summary: string
    vibeCheck: string
    recommendations: string[]
    caption: string
    roast: string
  }
}

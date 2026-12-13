// Sample result for demo mode: same shape as the /api/analytics response.
// Lets people without a Canvas token (or when the LLM API is down) see the
// full Wrapped experience. The student and all numbers are made up.

import type { AnalyticsData } from "./types"

export const DEMO_DATA: AnalyticsData = {
  student_name: "Alex Rivera",
  semester_name: "Fall 2025 (Demo)",
  analytics: {
    crossCourse: {
      bestClass: "Intro to Computer Science",
      worstClass: "Organic Chemistry",
      overallAvgScore: 87,
      totalClutch: 9,
      totalLate: 3,
    },
    courses: [
      {
        courseName: "Intro to Computer Science",
        overallAvgScore: 96,
        lateRate: 0,
        latestLateMinutes: null,
        averageLateMinutes: null,
        lateSubmissionCount: 0,
        earliestSubmissionMinutes: 6480, // 4.5 days early
        closestToDeadlineMinutes: 12,
        clutchSubmissionCount: 1,
        trend: 3,
        aboveClassCount: 14,
        belowClassCount: 1,
        avgVsClassDelta: 13,
        percentileVsClass: 76,
      },
      {
        courseName: "Linear Algebra",
        overallAvgScore: 91,
        lateRate: 0.05,
        latestLateMinutes: 95,
        averageLateMinutes: 95,
        lateSubmissionCount: 1,
        earliestSubmissionMinutes: 2880,
        closestToDeadlineMinutes: 4,
        clutchSubmissionCount: 3,
        trend: 9,
        aboveClassCount: 11,
        belowClassCount: 3,
        avgVsClassDelta: 9,
        percentileVsClass: 68,
      },
      {
        courseName: "English Composition",
        overallAvgScore: 88,
        lateRate: 0,
        latestLateMinutes: null,
        averageLateMinutes: null,
        lateSubmissionCount: 0,
        earliestSubmissionMinutes: 1440,
        closestToDeadlineMinutes: 2,
        clutchSubmissionCount: 4,
        trend: 1,
        aboveClassCount: 7,
        belowClassCount: 4,
        avgVsClassDelta: 4,
        percentileVsClass: 58,
      },
      {
        courseName: "Intro to Psychology",
        overallAvgScore: 84,
        lateRate: 0.1,
        latestLateMinutes: 2160, // 1.5 days late
        averageLateMinutes: 780,
        lateSubmissionCount: 2,
        earliestSubmissionMinutes: 720,
        closestToDeadlineMinutes: 9,
        clutchSubmissionCount: 1,
        trend: -2,
        aboveClassCount: 6,
        belowClassCount: 6,
        avgVsClassDelta: 1,
        percentileVsClass: 52,
      },
      {
        courseName: "Organic Chemistry",
        overallAvgScore: 78,
        lateRate: 0.15,
        latestLateMinutes: 340,
        averageLateMinutes: 160,
        lateSubmissionCount: 3,
        earliestSubmissionMinutes: 300,
        closestToDeadlineMinutes: 6,
        clutchSubmissionCount: 0,
        trend: 14,
        aboveClassCount: 5,
        belowClassCount: 8,
        avgVsClassDelta: -2,
        percentileVsClass: 46,
      },
    ],
  },
  persona: {
    archetype: "The Clutch Comeback Kid",
    stats: {
      clutch: 8,
      highScorer: 8,
      speedster: 5,
      consistency: 6,
      risk: 7,
    },
    summary:
      "Scored above the class average in 4 out of 5 courses and climbed 14 points in Organic Chemistry after a rough start, though 9 submissions landed within 15 minutes of the deadline.",
    vibeCheck:
      "You treat deadlines like a suggestion box: close enough to touch, but somehow it always works out. High grades, higher heart rate.",
    recommendations: [
      "Start problem sets a day earlier to turn clutch saves into comfortable wins",
      "Use the study habits from your CS class in Organic Chemistry",
      "Keep going to office hours, since your second-half grades show it pays off",
    ],
    caption:
      "An 87% average with 9 near-deadline submissions and a 14-point Organic Chemistry comeback: you do your best work under pressure.",
    roast:
      "Your Canvas submission timestamps read like a heart monitor during a horror movie.",
  },
}

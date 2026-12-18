export const smokeData = {
  portalUrl: '/index.html',
  examUrl: '/exam/index.html',
  targetTrack: {
    cardId: 'card-playwright',
    urlPattern: /\/Playwright\/index\.html$/,
    expectedCompletedPrefix: /^1 \/ \d+/,
  },
  exam: {
    questionCount: 1,
    choiceValue: 0,
    firstQuestionNumber: 1,
    progressPattern: /^ข้อ 1 \/ 1$/,
    scorePattern: /^[01] \/ 1$/,
  },
} as const;

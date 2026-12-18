export const smokeLabels = {
  th: {
    portalHeading: 'QA Automation Coding Course',
    enterTrackButton: /เข้าสู่บทเรียน/,
    mockExamCta: /Mixed Mock Exam/,
    runTestsButton: /Run Tests/,
    solutionButton: /เฉลย/,
    applySolutionButton: 'ใช้เฉลยใน Editor',
    validationFailedText: 'ผลการรัน: ล้มเหลว (Failed)',
    validationPassedText: 'ผลการรัน: สำเร็จ (Passed)',
    lessonPassedHeading: 'บทเรียนผ่านการทดสอบแล้ว!',
    examHeading: /Mixed Mock Exam/,
    questionCountLabel: 'จำนวนข้อ',
    startExamButton: /เริ่มทำข้อสอบ/,
    submitExamButton: 'ส่งคำตอบ',
  },
} as const;

export const L = smokeLabels.th;

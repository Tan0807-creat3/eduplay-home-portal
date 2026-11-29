import { describe, expect, it } from "bun:test";

import { surveySubmissionSchema, type SurveySubmission } from "../src/lib/survey-schema";

function validSurvey(): SurveySubmission {
  return {
    q1: "Giáo viên",
    q2: "Đây là lần đầu tiên.",
    q3: "Website chính thức.",
    q4: 3,
    q5: "Bình thường.",
    q6: "Tốt.",
    q7: "Không gặp lỗi.",
    q8: "",
    q9: ["Quản lý dự án."],
    q10: "Quản lý dự án.",
    q11: "Tiết kiệm thời gian soạn trò chơi.",
    q12: "Dễ.",
    q13: "Hài lòng.",
    q14: "Khá tốt.",
    q15: "Có tiết kiệm.",
    q16: "Đồng ý.",
    q17: "Có, nhưng cần tham khảo hướng dẫn.",
    q18: 4,
    q19: 8,
    q20: "Dễ dùng cho giờ học.",
    q21: ["Thêm nhiều thể loại trò chơi."],
    q22: "Mong có thêm mẫu trò chơi.",
    q23: "Cải thiện tốc độ tải.",
    q24: "Các trò chơi hữu ích.",
    q25: "Cảm ơn đội ngũ phát triển.",
  };
}

describe("EduPlay Studio survey validation", () => {
  it("keeps the interface rating on the requested 1–5 scale", () => {
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q4: 1 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q4: 5 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q4: 0 }).success).toBe(false);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q4: 6 }).success).toBe(false);
  });

  it("keeps the overall satisfaction rating on the requested 1–5 scale", () => {
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q18: 1 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q18: 5 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q18: 0 }).success).toBe(false);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q18: 6 }).success).toBe(false);
  });

  it("accepts recommendation scores from 0 through 10 and rejects outside values", () => {
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q19: 0 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q19: 10 }).success).toBe(true);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q19: -1 }).success).toBe(false);
    expect(surveySubmissionSchema.safeParse({ ...validSurvey(), q19: 11 }).success).toBe(false);
  });

  it("allows the optional error description to be omitted", () => {
    const answers = validSurvey();
    const { q8: _optionalErrorDetails, ...withoutOptionalDetails } = answers;

    expect(surveySubmissionSchema.safeParse(withoutOptionalDetails).success).toBe(true);
  });
});
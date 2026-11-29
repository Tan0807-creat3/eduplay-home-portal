import { createServerFn } from "@tanstack/react-start";

import {
  surveySubmissionSchema,
  surveySummarySchema,
  type SurveySummary,
} from "@/lib/survey-schema";

export const submitSurvey = createServerFn({ method: "POST" })
  .inputValidator((input) => surveySubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("survey_responses").insert({ answers: data });

    if (error) {
      throw new Error("Không thể lưu khảo sát. Vui lòng thử lại sau.");
    }

    return { submitted: true };
  });

export const getSurveySummary = createServerFn({ method: "GET" }).handler(async (): Promise<SurveySummary> => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("get_survey_public_summary");

  if (error || data == null) {
    throw new Error("Chưa thể tải số liệu khảo sát. Vui lòng thử lại sau.");
  }

  return surveySummarySchema.parse(data);
});
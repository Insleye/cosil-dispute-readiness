import { ReadinessAssessment } from "@/components/readiness-assessment";
import { ReadinessAnalytics } from "@/components/readiness-analytics";
import { complexityFlags, dimensionIntroductions, dimensions, questions } from "@/lib/readiness-content";
export default function Page() {
  return <><ReadinessAssessment dimensions={dimensions} dimensionIntroductions={dimensionIntroductions} questions={questions} complexityFlags={complexityFlags} /><ReadinessAnalytics /></>;
}


import { articleMetadata } from "@/features/company/blog/metadata";
import { substitutionChoiceArticle } from "@/features/company/blog/substitution-choice-content";

export const metadata = articleMetadata(substitutionChoiceArticle);
export { SubstitutionChoicePage as default } from "@/features/company/blog/substitution-choice-page";

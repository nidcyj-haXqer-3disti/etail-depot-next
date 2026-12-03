import { articleMetadata } from "@/features/company/blog/metadata";
import { agentInstructionLimitsArticle } from "@/features/company/blog/agent-instruction-limits-content";

export const metadata = articleMetadata(agentInstructionLimitsArticle);
export { AgentInstructionLimitsPage as default } from "@/features/company/blog/agent-instruction-limits-page";

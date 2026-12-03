import { articleMetadata } from "@/features/company/blog/metadata";
import { agentPurchaseAuthorityArticle } from "@/features/company/blog/agent-purchase-authority-content";

export const metadata = articleMetadata(agentPurchaseAuthorityArticle);
export { AgentPurchaseAuthorityPage as default } from "@/features/company/blog/agent-purchase-authority-page";

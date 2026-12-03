import { articleMetadata } from "@/features/company/blog/metadata";
import { agentStoreAccessArticle } from "@/features/company/blog/agent-store-access-content";

export const metadata = articleMetadata(agentStoreAccessArticle);
export { AgentStoreAccessPage as default } from "@/features/company/blog/agent-store-access-page";

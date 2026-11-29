import { getProjects } from "@/lib/projects";
import { buildKnowledge } from "@/lib/studioChat";

import { StudioChat } from "./StudioChat";

/**
 * Server wrapper: builds the chatbot's knowledge from the live site content
 * (services, process, FAQ and projects) and hands it to the client widget.
 * Because it reads the same sources the pages render from, the bot updates
 * automatically whenever content changes in code or in the CMS.
 */
export async function StudioChatMount() {
  const projects = await getProjects();
  const knowledge = buildKnowledge(projects);
  return <StudioChat knowledge={knowledge} />;
}

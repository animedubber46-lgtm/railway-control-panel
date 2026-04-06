import { ProjectForm } from "@/components/project-form";
import { requireUser } from "@/lib/auth";

export default async function NewProjectPage() {
  const user = await requireUser();
  const snapshot = ((user.railwayAccount?.workspaceSnapshot as any[]) || []).map((project) => ({
    id: project.id,
    name: project.name,
    environments: project.environments || [],
    services: (project.services || []).map((service: any) => ({ id: service.id, name: service.name })),
  }));

  return <ProjectForm railwayProjects={snapshot} />;
}

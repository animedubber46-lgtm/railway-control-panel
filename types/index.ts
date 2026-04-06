export type RailwayProjectSummary = {
  id: string;
  name: string;
  environments?: Array<{ id: string; name: string }>;
  services?: Array<{
    id: string;
    name: string;
    icon?: string | null;
    deployments?: Array<{
      id: string;
      status: string;
      createdAt?: string;
      staticUrl?: string | null;
    }>;
    latestDeployment?: {
      id: string;
      status: string;
      createdAt?: string;
      staticUrl?: string | null;
    } | null;
  }>;
};

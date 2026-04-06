import { decryptString } from "@/lib/crypto";
import { db } from "@/lib/db";

const RAILWAY_API = "https://backboard.railway.com/graphql/v2";

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export async function railwayRequest<T>(token: string, query: string, variables?: Record<string, unknown>) {
  const res = await fetch(RAILWAY_API, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  const json = (await res.json()) as GraphQLResponse<T>;
  if (!res.ok || json.errors?.length) {
    throw new Error(json.errors?.[0]?.message || "Railway API request failed");
  }
  return json.data as T;
}

export async function getRailwayTokenForUser(userId: string) {
  const account = await db.railwayAccount.findUnique({ where: { userId } });
  if (!account) throw new Error("Connect Railway first");
  return decryptString(account.encryptedToken);
}

export async function validateRailwayToken(token: string) {
  const query = `
    query ViewerProfile {
      me {
        id
        email
        name
      }
      projects {
        edges {
          node {
            id
            name
          }
        }
      }
    }
  `;

  return railwayRequest<{
    me: { id: string; email?: string | null; name?: string | null };
    projects: { edges: Array<{ node: { id: string; name: string } }> };
  }>(token, query);
}

export async function fetchWorkspaceSnapshot(token: string) {
  const query = `
    query DashboardProjects {
      projects {
        edges {
          node {
            id
            name
            environments {
              edges {
                node {
                  id
                  name
                }
              }
            }
            services {
              edges {
                node {
                  id
                  name
                  icon
                  deployments(first: 5) {
                    edges {
                      node {
                        id
                        status
                        createdAt
                        staticUrl
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const data = await railwayRequest<{
    projects: {
      edges: Array<{
        node: {
          id: string;
          name: string;
          environments: { edges: Array<{ node: { id: string; name: string } }> };
          services: {
            edges: Array<{
              node: {
                id: string;
                name: string;
                icon?: string | null;
                deployments: { edges: Array<{ node: { id: string; status: string; createdAt?: string; staticUrl?: string | null } }> };
              };
            }>;
          };
        };
      }>;
    };
  }>(token, query);

  return data.projects.edges.map(({ node }) => ({
    id: node.id,
    name: node.name,
    environments: node.environments.edges.map(({ node }) => node),
    services: node.services.edges.map(({ node }) => ({
      id: node.id,
      name: node.name,
      icon: node.icon,
      deployments: node.deployments.edges.map(({ node }) => node),
      latestDeployment: node.deployments.edges[0]?.node ?? null,
    })),
  }));
}

export async function fetchDeploymentLogs(token: string, deploymentId: string) {
  const query = `
    query DeploymentLogs($deploymentId: String!) {
      deployment(id: $deploymentId) {
        id
        status
        buildLogs
        logs
      }
    }
  `;

  return railwayRequest<{
    deployment: {
      id: string;
      status: string;
      buildLogs?: string | null;
      logs?: string | null;
    };
  }>(token, query, { deploymentId });
}

export async function runServiceAction(
  token: string,
  action: "deploy" | "redeploy" | "restart" | "stop",
  serviceId: string,
  environmentId: string,
) {
  const documents = {
    deploy: `
      mutation DeployService($serviceId: String!, $environmentId: String!) {
        serviceDeploy(serviceId: $serviceId, environmentId: $environmentId) {
          id
          status
        }
      }
    `,
    redeploy: `
      mutation RedeployService($serviceId: String!, $environmentId: String!) {
        serviceRedeploy(serviceId: $serviceId, environmentId: $environmentId) {
          id
          status
        }
      }
    `,
    restart: `
      mutation RestartService($serviceId: String!, $environmentId: String!) {
        serviceInstanceRestart(serviceId: $serviceId, environmentId: $environmentId) {
          id
          status
        }
      }
    `,
    stop: `
      mutation StopService($serviceId: String!, $environmentId: String!) {
        serviceInstanceStop(serviceId: $serviceId, environmentId: $environmentId) {
          id
          status
        }
      }
    `,
  } as const;

  return railwayRequest<Record<string, { id: string; status?: string }>>(
    token,
    documents[action],
    { serviceId, environmentId },
  );
}

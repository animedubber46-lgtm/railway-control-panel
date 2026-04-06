import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const railwayTokenSchema = z.object({
  token: z.string().min(20),
});

export const projectSchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().max(300).optional().or(z.literal("")),
  runtime: z.enum(["PYTHON_BOT", "PYTHON_WEB", "NODE_APP", "DOCKER_APP", "WORKER"]),
  sourceType: z.enum(["github", "zip", "template", "manual"]),
  sourceValue: z.string().max(300).optional().or(z.literal("")),
  railwayProjectId: z.string().optional().or(z.literal("")),
  railwayServiceId: z.string().optional().or(z.literal("")),
  railwayEnvId: z.string().optional().or(z.literal("")),
  buildCommand: z.string().max(200).optional().or(z.literal("")),
  startCommand: z.string().max(200).optional().or(z.literal("")),
  rootDirectory: z.string().max(100).optional().or(z.literal("")),
  envVars: z.record(z.string()).optional(),
  tags: z.array(z.string()).default([]),
});

export const actionSchema = z.object({
  action: z.enum(["deploy", "redeploy", "restart", "stop"]),
  serviceId: z.string().min(1),
  environmentId: z.string().min(1),
  projectId: z.string().optional(),
});

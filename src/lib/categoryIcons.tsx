import { Fingerprint, Braces, KeyRound, Lock, UserRound, Binary, Globe, Clock, Type, Palette, Database, Network, GitBranch, Brain, Image, type LucideIcon } from "lucide-react";
import type { ToolMeta } from "./tools";

export const categoryIcons: Record<ToolMeta["category"], LucideIcon> = {
  jwt: Fingerprint,
  json: Braces,
  crypto: KeyRound,
  security: Lock,
  identity: UserRound,
  encoding: Binary,
  resources: Globe,
  text: Type, time: Clock, frontend: Palette, data: Database, api: Network, git: GitBranch, ai: Brain, files: Image,
};

export type Ecosystem = "cloud" | "microsoft" | "linux" | "windows" | "devops" | "cyber";

export interface EcosystemConfig {
  key: Ecosystem;
  label: string;
  color: string;
  icon: string;
}

export const ECOSYSTEMS: EcosystemConfig[] = [
  { key: "cloud", label: "Cloud", color: "var(--color-eco-cloud)", icon: "cloud" },
  { key: "microsoft", label: "Microsoft", color: "var(--color-eco-microsoft)", icon: "boxes" },
  { key: "linux", label: "Linux", color: "var(--color-eco-linux)", icon: "terminal" },
  { key: "windows", label: "Windows", color: "var(--color-eco-windows)", icon: "monitor" },
  { key: "devops", label: "DevOps", color: "var(--color-eco-devops)", icon: "git-branch" },
  { key: "cyber", label: "Cyber", color: "var(--color-eco-cyber)", icon: "shield" },
];

export function getEcosystem(key: string): EcosystemConfig | undefined {
  return ECOSYSTEMS.find((e) => e.key === key);
}

export function getEcosystemColor(key: string): string {
  return getEcosystem(key)?.color ?? "var(--color-text-secondary)";
}

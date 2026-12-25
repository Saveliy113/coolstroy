export type RepairStage = "rough" | "finish" | "turnkey";

export interface WorkDefinition {
  id: string;
  name: string;
  unit: string;
  pricePerUnit: number | null;
  stages: RepairStage[];
  ratioToArea: number;
  step: number;
  defaultNote: string;
}

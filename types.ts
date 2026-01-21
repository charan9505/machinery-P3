
export enum ShopName {
  WeldShop = 'Weld Shop',
  AssemblyShop = 'Assembly Shop',
  PressShop = 'Press Shop',
  PaintShop = 'Paint Shop',
  UtilityShop = 'Utility Shop',
}

export enum EquipmentCategory {
  BoomLift = 'Boom Lift',
  ScissorLift = 'Scissor Lift',
}

export interface Equipment {
  id: string;
  category: EquipmentCategory;
  underMaintenance: boolean;
  model: string;
  shop: ShopName;
}

export interface PlanEntry {
  id: string;
  date: string;
  shop: ShopName;
  activity: string;
  contractor: string;
  manpower: number;
  equipmentIds: string[]; // Supports multiple IDs from any category
  status: 'Planned' | 'In Progress' | 'Completed';
}

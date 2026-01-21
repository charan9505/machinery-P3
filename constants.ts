
import { Equipment, EquipmentCategory, ShopName, PlanEntry } from './types';

export const EQUIPMENT_MASTER: Equipment[] = [
  { id: 'BL-101', category: EquipmentCategory.BoomLift, underMaintenance: false, model: 'Genie S-60', shop: ShopName.WeldShop },
  { id: 'BL-102', category: EquipmentCategory.BoomLift, underMaintenance: true, model: 'Genie S-65', shop: ShopName.AssemblyShop },
  { id: 'BL-103', category: EquipmentCategory.BoomLift, underMaintenance: false, model: 'JLG 600S', shop: ShopName.WeldShop },
  { id: 'BL-104', category: EquipmentCategory.BoomLift, underMaintenance: false, model: 'JLG 800AJ', shop: ShopName.PressShop },
  { id: 'SL-201', category: EquipmentCategory.ScissorLift, underMaintenance: false, model: 'Skyjack SJ3219', shop: ShopName.AssemblyShop },
  { id: 'SL-202', category: EquipmentCategory.ScissorLift, underMaintenance: false, model: 'Skyjack SJ4632', shop: ShopName.PaintShop },
  { id: 'SL-203', category: EquipmentCategory.ScissorLift, underMaintenance: false, model: 'JLG 1930ES', shop: ShopName.UtilityShop },
  { id: 'SL-204', category: EquipmentCategory.ScissorLift, underMaintenance: true, model: 'JLG 3246ES', shop: ShopName.WeldShop },
  { id: 'SL-205', category: EquipmentCategory.ScissorLift, underMaintenance: false, model: 'Skyjack SJ4740', shop: ShopName.PressShop },
];

export const INITIAL_PLANS: PlanEntry[] = [
  {
    id: '1',
    date: new Date().toISOString().split('T')[0],
    shop: ShopName.WeldShop,
    activity: 'Main Girder Welding & Support',
    contractor: 'ABC Engineering',
    manpower: 12,
    equipmentIds: ['BL-101', 'BL-103'],
    status: 'Planned',
  }
];

export const SHOPS = Object.values(ShopName);
export const CATEGORIES = Object.values(EquipmentCategory);

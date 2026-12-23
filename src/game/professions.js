export const PROFESSIONS = {
  farmer: {
    id: "farmer",
    nameAr: "مزارع",
    nameEn: "Farmer",
    tier: 1,
    baseIncome: 1200,
    unlockLevel: 1,
    projects: ["greenhouse", "orchard", "irrigation"]
  },
  livestock: {
    id: "livestock",
    nameAr: "مربي حيوانات",
    nameEn: "Livestock",
    tier: 2,
    baseIncome: 1800,
    unlockLevel: 2,
    projects: ["dairy_farm", "poultry_barn"]
  },
  supermarket: {
    id: "supermarket",
    nameAr: "سوبر ماركت",
    nameEn: "Supermarket",
    tier: 3,
    baseIncome: 2600,
    unlockLevel: 3,
    projects: ["mini_mart", "hyper_branch"]
  },
  real_estate: {
    id: "real_estate",
    nameAr: "عقارات",
    nameEn: "Real Estate",
    tier: 4,
    baseIncome: 3800,
    unlockLevel: 4,
    projects: ["apartments", "commercial_tower"]
  },
  factories: {
    id: "factories",
    nameAr: "مصانع",
    nameEn: "Factories",
    tier: 5,
    baseIncome: 5200,
    unlockLevel: 6,
    projects: ["food_plant", "building_materials"]
  },
  butcher: {
    id: "butcher",
    nameAr: "ملحمة",
    nameEn: "Butcher",
    tier: 3,
    baseIncome: 2400,
    unlockLevel: 3,
    projects: ["cold_shop", "processing_unit"]
  },
  dealership: {
    id: "dealership",
    nameAr: "معرض مركبات",
    nameEn: "Dealership",
    tier: 5,
    baseIncome: 4900,
    unlockLevel: 5,
    projects: ["used_lot", "showroom"]
  },
  quarry: {
    id: "quarry",
    nameAr: "حفريات ومقالع",
    nameEn: "Quarry",
    tier: 4,
    baseIncome: 4100,
    unlockLevel: 4,
    projects: ["stone_pit", "crusher_line"]
  },
  delivery: {
    id: "delivery",
    nameAr: "توصيل ولوجستيات",
    nameEn: "Delivery",
    tier: 3,
    baseIncome: 2700,
    unlockLevel: 3,
    projects: ["city_vans", "reefer_fleet"]
  },
  repair_shop: {
    id: "repair_shop",
    nameAr: "ورشة صيانة",
    nameEn: "Repair Shop",
    tier: 2,
    baseIncome: 2000,
    unlockLevel: 2,
    projects: ["garage_bay", "diagnostics_center"]
  }
};

export function getProfession(id) {
  return PROFESSIONS[id] || PROFESSIONS.farmer;
}

export function getAvailableProfessions(level = 1) {
  return Object.values(PROFESSIONS).filter((p) => p.unlockLevel <= level);
}

export function calculateProfessionIncome(id, level = 1, stage = 1) {
  const prof = getProfession(id);
  const safeLevel = Math.max(1, Number(level) || 1);
  const safeStage = Math.min(10, Math.max(1, Number(stage) || 1));
  const levelBonus = 1 + (safeLevel - 1) * 0.15;
  const stageBonus = 1 + (safeStage - 1) * 0.12;
  return Math.round(prof.baseIncome * levelBonus * stageBonus);
}

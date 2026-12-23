export const PROJECTS = {
  greenhouse: {
    id: "greenhouse",
    professionId: "farmer",
    nameAr: "بيت بلاستيكي",
    nameEn: "Greenhouse",
    baseCost: 8000,
    maxStage: 10,
    cycleIncome: 1500
  },
  orchard: {
    id: "orchard",
    professionId: "farmer",
    nameAr: "بستان أشجار",
    nameEn: "Orchard",
    baseCost: 18000,
    maxStage: 10,
    cycleIncome: 3200
  },
  irrigation: {
    id: "irrigation",
    professionId: "farmer",
    nameAr: "شبكة ري ذكية",
    nameEn: "Smart Irrigation",
    baseCost: 35000,
    maxStage: 10,
    cycleIncome: 5800
  },
  dairy_farm: {
    id: "dairy_farm",
    professionId: "livestock",
    nameAr: "مزرعة ألبان",
    nameEn: "Dairy Farm",
    baseCost: 25000,
    maxStage: 10,
    cycleIncome: 4600
  },
  poultry_barn: {
    id: "poultry_barn",
    professionId: "livestock",
    nameAr: "حظيرة دواجن",
    nameEn: "Poultry Barn",
    baseCost: 16000,
    maxStage: 10,
    cycleIncome: 3100
  },
  mini_mart: {
    id: "mini_mart",
    professionId: "supermarket",
    nameAr: "بقالة حي",
    nameEn: "Mini Mart",
    baseCost: 30000,
    maxStage: 10,
    cycleIncome: 5400
  },
  hyper_branch: {
    id: "hyper_branch",
    professionId: "supermarket",
    nameAr: "فرع هايبر ماركت",
    nameEn: "Hyper Branch",
    baseCost: 95000,
    maxStage: 10,
    cycleIncome: 14500
  },
  apartments: {
    id: "apartments",
    professionId: "real_estate",
    nameAr: "عمارة سكنية",
    nameEn: "Apartment Building",
    baseCost: 120000,
    maxStage: 10,
    cycleIncome: 19000
  },
  commercial_tower: {
    id: "commercial_tower",
    professionId: "real_estate",
    nameAr: "برج تجاري",
    nameEn: "Commercial Tower",
    baseCost: 280000,
    maxStage: 10,
    cycleIncome: 42000
  },
  food_plant: {
    id: "food_plant",
    professionId: "factories",
    nameAr: "مصنع غذائيات",
    nameEn: "Food Plant",
    baseCost: 160000,
    maxStage: 10,
    cycleIncome: 26000
  },
  building_materials: {
    id: "building_materials",
    professionId: "factories",
    nameAr: "مصنع مواد بناء",
    nameEn: "Building Materials Plant",
    baseCost: 240000,
    maxStage: 10,
    cycleIncome: 37000
  },
  cold_shop: {
    id: "cold_shop",
    professionId: "butcher",
    nameAr: "ملحمة مبردة",
    nameEn: "Cold Butcher Shop",
    baseCost: 28000,
    maxStage: 10,
    cycleIncome: 5100
  },
  processing_unit: {
    id: "processing_unit",
    professionId: "butcher",
    nameAr: "وحدة تجهيز لحوم",
    nameEn: "Meat Processing Unit",
    baseCost: 75000,
    maxStage: 10,
    cycleIncome: 12400
  },
  used_lot: {
    id: "used_lot",
    professionId: "dealership",
    nameAr: "ساحة مستعمل",
    nameEn: "Used Car Lot",
    baseCost: 85000,
    maxStage: 10,
    cycleIncome: 13800
  },
  showroom: {
    id: "showroom",
    professionId: "dealership",
    nameAr: "معرض وكالة",
    nameEn: "Showroom",
    baseCost: 220000,
    maxStage: 10,
    cycleIncome: 34000
  },
  stone_pit: {
    id: "stone_pit",
    professionId: "quarry",
    nameAr: "مقلع حجر",
    nameEn: "Stone Pit",
    baseCost: 90000,
    maxStage: 10,
    cycleIncome: 14900
  },
  crusher_line: {
    id: "crusher_line",
    professionId: "quarry",
    nameAr: "خط كسارة",
    nameEn: "Crusher Line",
    baseCost: 195000,
    maxStage: 10,
    cycleIncome: 31000
  },
  city_vans: {
    id: "city_vans",
    professionId: "delivery",
    nameAr: "مركز شاحنات مدينة",
    nameEn: "City Vans Hub",
    baseCost: 42000,
    maxStage: 10,
    cycleIncome: 7600
  },
  reefer_fleet: {
    id: "reefer_fleet",
    professionId: "delivery",
    nameAr: "أسطول تبريد",
    nameEn: "Reefer Fleet",
    baseCost: 115000,
    maxStage: 10,
    cycleIncome: 18500
  },
  garage_bay: {
    id: "garage_bay",
    professionId: "repair_shop",
    nameAr: "حارة صيانة",
    nameEn: "Garage Bay",
    baseCost: 22000,
    maxStage: 10,
    cycleIncome: 4100
  },
  diagnostics_center: {
    id: "diagnostics_center",
    professionId: "repair_shop",
    nameAr: "مركز فحص وبرمجة",
    nameEn: "Diagnostics Center",
    baseCost: 65000,
    maxStage: 10,
    cycleIncome: 10900
  }
};

export function getProject(projectId) {
  return PROJECTS[projectId] || null;
}

export function getStageUpgradeCost(projectId, currentStage = 1) {
  const proj = getProject(projectId);
  if (!proj) return 0;
  const stage = Math.min(proj.maxStage, Math.max(1, Number(currentStage) || 1));
  return Math.round(proj.baseCost * Math.pow(1.28, stage - 1));
}

export function getUsedResaleValue(projectId, currentStage = 1, condition = 100) {
  const proj = getProject(projectId);
  if (!proj) return 0;
  const totalInvested = getStageUpgradeCost(projectId, currentStage);
  const safeCond = Math.min(100, Math.max(0, Number(condition) || 0)) / 100;
  return Math.round(totalInvested * 0.55 * (0.4 + 0.6 * safeCond));
}

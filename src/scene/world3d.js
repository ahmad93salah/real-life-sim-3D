export const REGIONS = {
  city: {
    id: "city",
    nameAr: "المدينة",
    terrain: "urban",
    priceMultiplier: 1.25,
    travelCost: 300
  },
  village: {
    id: "village",
    nameAr: "القرية",
    terrain: "farmland",
    priceMultiplier: 0.9,
    travelCost: 150
  },
  desert: {
    id: "desert",
    nameAr: "الصحراء",
    terrain: "arid_quarry",
    priceMultiplier: 1.1,
    travelCost: 450
  },
  coast: {
    id: "coast",
    nameAr: "الساحل والبحر",
    terrain: "coastal_port",
    priceMultiplier: 1.35,
    travelCost: 500
  }
};

export function createIsoGrid(cols = 12, rows = 12, tileSize = 48) {
  const tiles = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const isoX = (x - y) * (tileSize * 0.85);
      const isoY = (x + y) * (tileSize * 0.45);
      tiles.push({ x, y, isoX, isoY, buildingId: null });
    }
  }
  return { cols, rows, tileSize, tiles };
}

export function getRegionalPrice(basePrice, regionId = "city") {
  const region = REGIONS[regionId] || REGIONS.city;
  return Math.round(Number(basePrice || 0) * region.priceMultiplier);
}

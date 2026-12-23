export const FLEET_VEHICLES = {
  pickup_light: {
    id: "pickup_light",
    nameAr: "بيك أب خفيف",
    nameEn: "Light Pickup",
    category: "delivery",
    basePrice: 14000,
    capacity: 25,
    refrigerated: false,
    wearPerTrip: 4
  },
  reefer_truck: {
    id: "reefer_truck",
    nameAr: "شاحنة تبريد",
    nameEn: "Refrigerated Truck",
    category: "logistics",
    basePrice: 48000,
    capacity: 80,
    refrigerated: true,
    wearPerTrip: 6
  },
  dump_truck: {
    id: "dump_truck",
    nameAr: "قلاب حفريات",
    nameEn: "Dump Truck",
    category: "quarry",
    basePrice: 65000,
    capacity: 120,
    refrigerated: false,
    wearPerTrip: 9
  },
  service_van: {
    id: "service_van",
    nameAr: "فان صيانة متنقل",
    nameEn: "Service Van",
    category: "repair",
    basePrice: 24000,
    capacity: 35,
    refrigerated: false,
    wearPerTrip: 5
  }
};

export function getVehicle(vehicleId) {
  return FLEET_VEHICLES[vehicleId] || null;
}

export function calculateVehicleUsedValue(vehicleId, condition = 100) {
  const v = getVehicle(vehicleId);
  if (!v) return 0;
  const safeCond = Math.min(100, Math.max(0, Number(condition) || 0)) / 100;
  return Math.round(v.basePrice * 0.6 * (0.35 + 0.65 * safeCond));
}

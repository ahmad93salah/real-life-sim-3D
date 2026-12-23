export function createVisitShopState(regionId = "city") {
  return {
    regionId,
    activeTab: "buildings",
    cart: [],
    lastVisitAt: Date.now()
  };
}

export function addToVisitCart(state, item) {
  const safeItem = {
    id: item.id,
    nameAr: item.nameAr || item.id,
    price: Math.max(0, Number(item.price) || 0),
    qty: Math.max(1, Number(item.qty) || 1)
  };
  const existing = state.cart.find((c) => c.id === safeItem.id);
  if (existing) {
    existing.qty += safeItem.qty;
  } else {
    state.cart.push(safeItem);
  }
  return state;
}

export function getVisitCartTotal(state) {
  return (state.cart || []).reduce((sum, item) => sum + item.price * item.qty, 0);
}

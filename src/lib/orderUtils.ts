import { Order, ActiveFilters } from './types';

export const filterOrders = (
  orders: Order[],
  searchTerm: string,
  activeFilters: ActiveFilters
): Order[] => {
  let result = [...orders];

  if (searchTerm) {
    const lowerSearchTerm = searchTerm.toLowerCase();
    result = result.filter(
      (order) =>
        order.ticker.toLowerCase().includes(lowerSearchTerm) ||
        order.client.toLowerCase().includes(lowerSearchTerm)
    );
  }

  const activeTickerValues: string[] = [];
  for (const key in activeFilters) {
    if (key.startsWith('ticker') && activeFilters[key]) {
      activeTickerValues.push(activeFilters[key] as string);
    }
  }

  if (activeTickerValues.length > 0) {
    result = result.filter((order) =>
      activeTickerValues.includes(order.ticker)
    );
  }

  if (activeFilters.user === 'Lalit') {
    result = result.filter((order) => order.client === 'AAA002');
  }

  return result;
};

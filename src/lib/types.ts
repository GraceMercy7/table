export interface Order {
  id: string;
  time: string;
  client: string;
  ticker: string;
  side: 'Buy' | 'Sell';
  product: 'CNC' | 'NRML' | 'INTRADAY';
  qtyExecuted: number;
  qtyTotal: number;
  price: number;
  statusIcon?: boolean;
}

export interface ActiveFilters {
  user?: string;
  [key: string]: string | undefined;
}

export interface RfpSpec {
  key: string;
  value: string | number | boolean;
}

export interface RfpLineItem {
  id: string;
  rfpId: string;
  itemName: string;
  quantity: number;
  unitType?: string; // e.g., 'each', 'hour', 'kg'
  specs?: RfpSpec[];
}
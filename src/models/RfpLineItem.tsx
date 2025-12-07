export interface RfpSpecs {
  key: string;
  value: string | number | boolean;
}

export interface RfpLineItem {
  id: string;
  rfpId: string;
  itemName: string;
  quantity: number;
  unitType?: string;
  specs?: RfpSpecs[];
}

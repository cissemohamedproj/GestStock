export interface SupplyAttributes {
  id?: number;
  productId: number;
  supplierId: number;
  quantity: number;
  sellPrice: number;
}

export interface SupplyCreationDTO {
  productId: number;
  supplierId: number;
  quantity: number;
  sellPrice: number;
}

export interface SupplyUpdateDTO {
  productId: number;
  supplierId: number;
  quantity: number;
  sellPrice: number;
}

export interface SupplyResponseDTO {
  id: number;
  productId: number;
  productName: string;
  supplierId: number;
  supplierName: string;
  quantity: number;
  sellPrice: number;
}

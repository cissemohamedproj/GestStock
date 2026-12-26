export interface OrderItemsAttributes {
  id?: number;
  customerPrice: number;
  quantity: number;
  productId: number;
  orderId: number
}
export interface OrderItemsCreationDTO {
  customerPrice: number;
  quantity: number;
  productId: number;
  orderId: number;
}
export interface OrderItemsUpdateDTO {
  customerPrice: number;
  quantity: number;
  productId: number;
  orderId: number
}

export interface OrdertItemsResponseDTO {
  id: number;
  customerPrice: number;
  quantity: number;
  productId: number;
  productName: string;
  productDescription: string;
  orderId: number
}


export const OrderStatus: "PENDING" | "CONFIRMED" | "DELIVRED" | "CANCELED" =
  "PENDING";

export interface SelectedOrderItems {
  prodId: number;
  quantity: number;
  price: number;
}

export interface OrderAttributes {
  id?: number;
  userId: number;
  status?: string;
  totalItems: number;
  totalAmount: number;
}

export interface OrderCreationDTO {
  userId: number;
  status: string;
  totalItems: number;
  totalAmount: number;
  items: SelectedOrderItems[];
}

export interface OrderUpdateDTO {
  id:number;
  userId: number;
  status: string;
  totalItems: number;
  totalAmount: number;
  items: SelectedOrderItems[];
}

export interface OrderResponseDTO {
  id: number;
  userId: number;
  status: string;
  totalItems: number;
  totalAmount: number;
}

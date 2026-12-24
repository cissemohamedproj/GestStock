export interface ProductAttributes {
  id?: number;
  name: string;
  stock: number;
  price: DoubleRange;
  description?: string;
  image?: string;
  categoryId: number;
}

export interface ProductCreationDTO {
  name: string;
  stock: number;
  price: DoubleRange;
  description?: string;
  image?: string;
  categoryId: number;
}

export interface ProductUpdateDTO {
  name: string;
  stock: number;
  price: DoubleRange;
  description?: string;
  image?: string;
  categoryId: number;
}

export interface ProductResponseDTO {
  id: number;
  name: string;
  stock: number;
  price: DoubleRange;
  description?: string;
  image?: string;
  categoryId: number;
}

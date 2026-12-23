export interface CategoryAttributes {
  id?: number;
  name: string;
  image?: string;
  description?: string;
}

export interface CategoryCreateDTO {
  name: string;
  image?: string;
  description?: string;
}

export interface CategoryUpdateDTO {
  name?: string;
  image?: string;
  description?: string;
}

export interface CategoryResponseDTO {
  id: number;
  name: string;
  description?: string;
  image?: string;
}

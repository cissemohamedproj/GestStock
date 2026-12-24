
export interface SupplyAttributes{
    id?: number,
    productId: number,
    product: string,
    supplierId: number,
    supplier: string,
    qunatity: number,
    selPrice: number
}



export interface SupplyCreationDTO{
    productId: number,
    product: string,
    supplierId: number,
    supplier: string,
    qunatity: number,
    selPrice: number
}

export interface SupplyUpdateDTO{
    productId: number,
    product: string,
    supplierId: number,
    supplier: string,
    qunatity: number,
    selPrice: number
}


export interface SupplyResponseDTO{
    id: number,
    productId: number,
    product: string,
    supplierId: number,
    supplier: string,
    qunatity: number,
    selPrice: number
}
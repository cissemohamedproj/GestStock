

export interface SupplierAttributes{
    id?: number,
    name: string,
    phone: string,
    address: string,
}




export interface SupplierCreationDTO{
    name: string,
    phone: string,
    address: string,
}



export interface SupplierUpdateDTO{
    name: string,
    phone: string,
    address: string,
}




export interface SupplierResponseDTO{
    id?: number,
    name: string,
    phone: string,
    address: string,
}
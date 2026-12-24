import { Request, Response } from "express";
import {
  SupplierCreationDTO,
  SupplierResponseDTO,
} from "../types/supplier.type.js";
import Supplier from "../models/supplier.model.js";
import { ApiResponse } from "../types/global.type.js";
import { AppError } from "../services/error.service.js";
import { Op } from "sequelize";

// Create Supplier
export const createSupplier = async (
  req: Request<{}, {}, SupplierCreationDTO>,
  res: Response<ApiResponse<SupplierResponseDTO>>,
): Promise<void> => {
  // Supplier existing verification
  const name: string = req.body.name.trim().toLowerCase();
  const phone: string = req.body.phone.trim();
  const address: string = req.body.address.trim().toLowerCase();
  const existingSupplier = await Supplier.findOne({
    where: { name, phone, address },
  });

  if (existingSupplier) {
    throw new AppError("A Supplier already exist", 400);
  }

  const createdSup = await Supplier.create(req.body);

  const response: SupplierResponseDTO = {
    id: createdSup.id,
    name: createdSup.name,
    phone: createdSup.phone,
    address: createdSup.address,
  };

  res
    .status(200)
    .json({
      success: true,
      message: "Supplier created successfuly",
      data: response,
    });
};

// Update Supplier
export const updateSupplier = async (
  req: Request<{ id: string }, {}, SupplierCreationDTO>,
  res: Response<ApiResponse<SupplierResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const name: string = req.body.name.trim().toLowerCase();
  const phone: string = req.body.phone.trim();
  const address: string = req.body.address.trim().toLowerCase();

  const supplier = await Supplier.findByPk(id);

  // Verify is Supplier Id exist
  if (!supplier) {
    throw new AppError("Supplier not found");
  }

  // Supplier existing verification
  const existingSupplier = await Supplier.findOne({
    where: { name, phone, address, id: { [Op.ne]: id } },
  });

  if (existingSupplier) {
    throw new AppError("A Supplier already exist", 400);
  }

  //   Updating Supplier
  const createdSup = await supplier.update(req.body);

  const response: SupplierResponseDTO = {
    id: createdSup.id,
    name: createdSup.name,
    phone: createdSup.phone,
    address: createdSup.address,
  };

  res
    .status(200)
    .json({
      success: true,
      message: "Supplier created successfuly",
      data: response,
    });
};

// Get Suppliers
export const getSuppliers = async (
  req: Request,
  res: Response<ApiResponse<SupplierResponseDTO[]>>,
): Promise<void> => {
  const response: SupplierResponseDTO[] = await Supplier.findAll();

  res
    .status(200)
    .json({
      success: true,
      message: "Suppliers fetched successfuly",
      data: response,
    });
};

// Get Supplier
export const getSupplier = async (
  req: Request<{ id: string }, {}, SupplierCreationDTO>,
  res: Response<ApiResponse<SupplierResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const supplier = await Supplier.findByPk(id);

  // Verify is Supplier Id exist
  if (!supplier) {
    throw new AppError("Supplier not found");
  }

  const response: SupplierResponseDTO = {
    id: supplier.id,
    name: supplier.name,
    phone: supplier.phone,
    address: supplier.address,
  };
  res
    .status(200)
    .json({
      success: true,
      message: "Supplier fetched successfuly",
      data: response,
    });
};

// Delete Supplier
export const deleteSupplier = async (
  req: Request<{ id: string }, {}, SupplierCreationDTO>,
  res: Response<ApiResponse<SupplierResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const supplier = await Supplier.findByPk(id);

  // Verify is Supplier Id exist
  if (!supplier) {
    throw new AppError("Supplier not found");
  }
  await supplier.destroy();
  res
    .status(200)
    .json({ success: true, message: "Supplier fetched successfuly" });
};

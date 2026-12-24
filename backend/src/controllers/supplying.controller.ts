import { Request, Response } from "express";
import {
  SupplyCreationDTO,
  SupplyResponseDTO,
} from "../types/supplying.type.js";
import { ApiResponse } from "../types/global.type.js";
import sequelize from "../config/database.js";
import Product from "../models/product.model.js";
import { AppError } from "../services/error.service.js";
import Supplying from "../models/supplying.model.js";
import Supplier from "../models/supplier.model.js";

// Create Supplying
export const createSupplying = async (
  req: Request<{}, {}, SupplyCreationDTO>,
  res: Response<ApiResponse<SupplyResponseDTO>>,
): Promise<void> => {
  // ----------Logic of Supplying---------
  // ADD Supplying quantity on relational Product Stock if exist
  // with Transaction logic, if there is an error all will be stop
  // Start Transaction
  const result = await sequelize.transaction(async (t) => {
    const prodID: number = Number(req.body.productId);
    const suppID: number = Number(req.body.supplierId);
    const quantity: number = Number(req.body.quantity);

    // Product verification
    const prod = await Product.findByPk(prodID);

    if (!prod) {
      throw new AppError("Product not found");
    }

    // Supplier Verification
    const supp = await Supplier.findByPk(suppID);

    if (!supp) {
      throw new AppError("Supplier not found");
    }

    // Add Supplying quantity on Product Stock
    const prodNewStockValue: number = Number(quantity + prod.stock);

    // change Product Stock value
    prod.stock = prodNewStockValue;
    // Save Product
    await prod.save({ transaction: t });

    // Creating Supplying
    const supplying: SupplyCreationDTO = await Supplying.create(
      { ...req.body },
      { transaction: t },
    );

    // Supplying Response
    const response: SupplyResponseDTO = {
      id: supplying.productId,
      quantity: supplying.quantity,
      sellPrice: supplying.sellPrice,
      productId: supplying.productId,
      productName: prod.name,
      supplierId: supplying.supplierId,
      supplierName: supp.name,
    };

    res.status(200).json({
      success: true,
      message: "Supplying created successfuly",
      data: response,
    });
  });

  //   Return Transaction result
  return result;

  //
};

// Update Supplying
export const updateSupplying = async (
  req: Request<{ id: string }, {}, SupplyCreationDTO>,
  res: Response<ApiResponse<SupplyResponseDTO>>,
): Promise<void> => {
  // ----------Logic of Supplying---------
  // Restore Supplying quantity on relational Product Stock if before updated Supplying value
  // ADD new Supplying quantity on relational Product Stock if exist
  // with Transaction logic, if there is an error all will be stop
  // Start Transaction
  const id: number = Number(req.params.id);
  const result = await sequelize.transaction(async (t) => {
    const prodID: number = Number(req.body.productId);
    const suppID: number = Number(req.body.supplierId);
    const quantity: number = Number(req.body.quantity);

    // Supplying Id verification
    const findSupplying: SupplyCreationDTO | any = await Supplying.findByPk(
      id,
      { transaction: t },
    );

    if (!findSupplying) {
      throw new AppError("Supplying not found", 404);
    }

    // Product verification
    const prod = await Product.findByPk(prodID, { transaction: t });

    if (!prod) {
      throw new AppError("Product not found", 404);
    }

    // Supplier Verification
    const supp = await Supplier.findByPk(suppID, { transaction: t });

    if (!supp) {
      throw new AppError("Supplier not found", 404);
    }

    // restore Product Stock before updating new Supplying values
    const restorProdStock: number = Number(prod.stock - findSupplying.quantity);

    // restore Product Stock value
    const lastProdStock = (prod.stock = restorProdStock);

    // Add Supplying quantity on Product Stock
    const prodNewStockValue: number = Number(quantity + lastProdStock);

    // change Product Stock value
    prod.stock = prodNewStockValue;
    // Save Product
    await prod.save({ transaction: t });

    // Creating Supplying
    const supplying = await findSupplying.update(
      { ...req.body },
      { transaction: t },
    );

    // Supplying Response
    const response: SupplyResponseDTO = {
      id: supplying.productId,
      quantity: supplying.quantity,
      sellPrice: supplying.sellPrice,
      productId: supplying.productId,
      productName: prod.name,
      supplierId: supplying.supplierId,
      supplierName: supp.name,
    };

    res.status(200).json({
      success: true,
      message: "Supplying created successfuly",
      data: response,
    });
  });

  //   Return Transaction result
  return result;

  //
};

// Get Supplyings
export const getSupplyings = async (
  req: Request,
  res: Response<ApiResponse<Supplying[]>>,
): Promise<void> => {
  const responses = await Supplying.findAll({
    include: [
      { model: Product, as: "product" },
      { model: Supplier, as: "supplier" },
    ],
  });

  res.status(200).json({
    success: true,
    message: "Supplyings fetched successfuly",
    data: responses,
  });
};

// Get Supplying
export const getSupplying = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<Supplying>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const supplying = await Supplying.findByPk(id, {
    include: [
      { model: Product, as: "product" },
      { model: Supplier, as: "supplier" },
    ],
  });

  if (!supplying) {
    throw new AppError("Supplying not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Supplyings fetched successfuly",
    data: supplying,
  });
};





// Delete and Cancel Supplying
export const deleteSupplying = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  // ----------Logic of Supplying---------
  // Restore Product Stock with Supplying quantity before deleting
  // with Transaction logic, if there is an error all will be stop

  // Start Transaction
  const id: number = Number(req.params.id);
  const result = await sequelize.transaction(async (t) => {
    // Supplying Id verification
    const findSupplying: SupplyCreationDTO | any = await Supplying.findByPk(
      id,
      { transaction: t },
    );

    if (!findSupplying) {
      throw new AppError("Supplying not found", 404);
    }

    const prodID: number = Number(findSupplying.productId);

    // Product verification
    const prod = await Product.findByPk(prodID, { transaction: t });

    if (!prod) {
      throw new AppError("Product not found", 404);
    }

    // restore Product Stock before updating new Supplying values
    const restorProdStock: number = Number(prod.stock - findSupplying.quantity);
    // restore Product Stock value
    const prodNewStockValue = (prod.stock = restorProdStock);

    // change Product Stock value
    prod.stock = prodNewStockValue;
    // Save Product
    await prod.save({ transaction: t });

    // Delete Supplying
    await findSupplying.destroy({ transaction: t });

    res.status(200).json({
      success: true,
      message: "Supplying created successfuly",
    });
  });

  //   Return Transaction result
  return result;

  //
};

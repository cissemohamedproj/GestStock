import { Request, Response } from "express";

import {
  ProductCreationDTO,
  ProductResponseDTO,
} from "../types/product.type.js";
import { ApiResponse } from "../types/global.type.js";
import Product from "../models/product.model.js";
import { AppError } from "../services/error.service.js";
import { Op } from "sequelize";
import Category from "../models/category.model.js";

// Create Product
export const createProduct = async (
  req: Request<{}, {}, ProductCreationDTO>,
  res: Response<ApiResponse<ProductResponseDTO>>,
): Promise<void> => {
  const name: string = req.body.name.trim().toLocaleLowerCase();
  const categoryId: number = Number(req.body.categoryId);

  // Verification if Product exist in a same Category
  const existingProd = await Product.findOne({
    where: { name, categoryId },
  });

  if (existingProd) {
    throw new AppError("Product already exist with this Category");
  }

  const createdProd = await Product.create(req.body);

  const response: ProductResponseDTO = {
    id: createdProd.id,
    name: createdProd.name,
    price: createdProd.price,
    stock: createdProd.stock,
    description: createdProd.description,
    image: createdProd.image,
    categoryId: createdProd.categoryId,
  };

  res.status(200).json({
    success: true,
    message: "Product created successfuly",
    data: response,
  });
};

// Update Product
export const updateProduct = async (
  req: Request<{ id: string }, {}, ProductCreationDTO>,
  res: Response<ApiResponse<ProductResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);
  const name: string = req.body.name.trim().toLocaleLowerCase();
  const categoryId: number = Number(req.body.categoryId);

  //   Verify if Product Id exist
  const prod = await Product.findByPk(id);

  if (!prod) {
    throw new AppError("Product not found", 404);
  }

  // Verification if Product exist in a same Category exclure current Product ID
  const existingProd = await Product.findOne({
    where: { name, categoryId, id: { [Op.ne]: id } },
  });

  if (existingProd) {
    throw new AppError("Product already exist in this Category", 400);
  }

  const updatedProd = await prod.update(req.body);

  const response: ProductResponseDTO = {
    id: updatedProd.id,
    name: updatedProd.name,
    price: updatedProd.price,
    stock: updatedProd.stock,
    description: updatedProd.description,
    image: updatedProd.image,
    categoryId: updatedProd.categoryId,
  };

  res.status(200).json({
    success: true,
    message: "Product updated successfuly",
    data: response,
  });
};

// Get Products
export const getProducts = async (
  req: Request,
  res: Response<ApiResponse<ProductResponseDTO[]>>,
): Promise<void> => {
  const products: ProductResponseDTO[] = await Product.findAll({
    include: [{ model: Category, as: "category" }],
  });

  res.status(200).json({
    success: true,
    message: "Product fetched successfuly",
    data: products,
  });
};

// Get Product
export const getProduct = async (
  req: Request<{ id: string }, {}, ProductCreationDTO>,
  res: Response<ApiResponse<ProductResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  // Verification if product exist
  const product: ProductResponseDTO | any = await Product.findByPk(id, {
    include: [{ model: Category, as: "category" }],
  });

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Product fetched successfuly",
    data: product,
  });
};

// Delete Product
export const deleteProduct = async (
  req: Request<{ id: string }, {}, ProductCreationDTO>,
  res: Response<ApiResponse<ProductResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  // Verification if product exist
  const product: ProductResponseDTO | any = await Product.findByPk(id);

  if (!product) {
    throw new AppError("Product not found", 404);
  }


  // ------------------------------------
  // ---------------ALERTE don't forget to verify later if produt is associate in a data before de delete---------------------
  // ------------------------------------

  await product.destroy()

  res.status(201).json({
    success: true,
    message: "Product Deleted successfuly",
    data: product,
  });
};

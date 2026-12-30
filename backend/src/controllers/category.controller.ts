import { Request, Response } from "express";
import { ApiResponse } from "../types/global.type.js";
import {
  CategoryCreateDTO,
  CategoryResponseDTO,
  CategoryUpdateDTO,
} from "../types/category.type.js";
import Category from "../models/category.model.js";
import { AppError } from "../services/error.service.js";
import { Op } from "sequelize";
import Product from "../models/product.model.js";

// Create Category
export const createCategory = async (
  req: Request<{}, {}, CategoryCreateDTO>,
  res: Response<ApiResponse<CategoryResponseDTO>>,
): Promise<void> => {
  const existingCategory = await Category.findOne({
    where: { name: req.body.name.trim().toLowerCase() },
  });

  if (existingCategory) {
    throw new AppError("A Category with the same name already exist", 400);
  }

  const category = await Category.create(req.body);

  const response: CategoryResponseDTO = {
    id: category.id,
    name: category.name,
    description: category.description || "",
    image: category.image || "",
  };

  res.status(201).json({
    success: true,
    message: "Category created successfuly",
    data: response,
  });
};

// Update Category
export const updateCategory = async (
  req: Request<{ id: string }, {}, CategoryUpdateDTO>,
  res: Response<ApiResponse<CategoryResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const category = await Category.findByPk(id);

  if (!category) {
    throw new AppError("Categry not found", 404);
  }

  const existingCategory = await Category.findOne({
    where: { name: req.body.name?.trim().toLowerCase(), id: { [Op.ne]: id } },
  });

  if (existingCategory) {
    throw new AppError("A Category with the same name exist", 400);
  }

  const updatedCat = await category.update({
    name: req.body.name,
    description: req.body?.description,
    image: req.body.image,
  });

  const response: CategoryResponseDTO = {
    id: updatedCat.id,
    name: updatedCat.name,
    description: updatedCat.description,
    image: updatedCat.image,
  };

  res.status(200).json({
    success: true,
    message: "Category created successfuly",
    data: response,
  });
};

// Get Categories
export const getCategories = async (
  req: Request,
  res: Response<ApiResponse<CategoryResponseDTO[]>>,
): Promise<void> => {
  const response = await Category.findAll();

  res.status(200).json({
    success: true,
    message: "Categories find successfuly",
    data: response,
  });
};

// Get Category
export const getCategory = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<CategoryResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const response = await Category.findByPk(id);

  if (!response) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Category fetched successfuly",
    data: response,
  });
};

// Get Category with all his Products

export const getCategoriesWithProducts = async (
  req: Request,
  res: Response<ApiResponse<CategoryResponseDTO[]>>,
): Promise<void> => {
  const response = await Category.findAll({
    include: [{ model: Product, as: "products" }],
  });

  res.status(200).json({
    success: true,
    message: "Categories fetched successfuly",
    data: response,
  });
};

// Get Category with all his products
export const getCategoryWithProducts = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<CategoryResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const response = await Category.findByPk(id, {
    include: [{ model: Product, as: "products" }],
  });

  if (!response) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Category fetched successfuly",
    data: response,
  });
};

// Delete Category
export const deleteCategory = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<CategoryResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const category = await Category.findByPk(id);

  if (!category) {
    throw new AppError("Categry not found", 404);
  }

  // --------------After-------------------
  // Find if Category has a relational
  await Category.destroy({ where: { id } });

  res.status(201).json({ success: true, message: "Deleted successfuly" });
};

import { Request, Response } from "express";

import { ApiResponse } from "../types/global.type.js";
import OrderItem from "../models/order-item.model.js";
import Order from "../models/order.model.js";
import {
  OrderCreationDTO,
  OrderResponseDTO,
  SelectedOrderItems,
} from "../types/order.type.js";
import User from "../models/user.model.js";
import { AppError } from "../services/error.service.js";
import sequelize from "../config/database.js";
import { loggedUser } from "../shared/logged-user.js";
import Product from "../models/product.model.js";

// Create Order
export const createOrder = async (
  req: Request<{}, {}, OrderCreationDTO>,
  res: Response<ApiResponse<OrderResponseDTO>>,
): Promise<void> => {
  const orderItems: SelectedOrderItems[] = req.body.items;
  // Order creation logic
  // we must create Order with UserID
  // each OrderItems that contain ProductID
  // we can have many OrderItems that related to the same Order

  // All these process will send with Sequelize Transition
  // if there is any error the Creation will be stop all in the same time without send any data

  // Starting Sequelize Transition
  const result = await sequelize.transaction(async (t) => {
    // Fetching logged User for related on Order
    const connectedUser = loggedUser(req, res);

    // extraction of Body Request
    const userId: number = Number(connectedUser.id);

    //  Get OrderItems length
    const itemsLength: number = Number(orderItems.length);

    // Verify if OrderItems is null
    if (itemsLength <= 0 || !itemsLength) {
      throw new AppError("You mast selecte at least 1 product");
    }

    // Initialize Items Lists
    const itemsLists: SelectedOrderItems[] = [];

    // initialize Total Amount
    let totalAmount: number = 0;

    // --------------------------------------------------
    // --------------------------------------------------
    // ForEach orderItems we will find and update Product Stock
    // --------------------------------------------------
    // --------------------------------------------------
    for (const item of orderItems) {
      // Find each Product
      const prod = await Product.findByPk(item.prodId, { transaction: t });

      // Verification if product exist
      if (!prod) {
        throw new AppError(`This Product ${item.prodId} does not exist`);
      }
      // Verification if Product Stock is enough
      const checkProdStock = prod.stock - item.quantity;

      if (checkProdStock < 0) {
        throw new AppError(
          `Out of stock for product ${prod.name}, stock available ${prod.stock} Quantity requested ${item.quantity}`,
        );
      }

      //   Push Item verifid into ItemsLists
      itemsLists.push(item);

      //   Calculate Total Amount
      totalAmount += Number(item.quantity * item.price);

      // Remove quantity in the Product Stock and save Product
      prod.stock = checkProdStock;
      // Saving the new Product stock
      await prod.save({ transaction: t });
    }
    // END Product update operation
    // -------------------------------

    // Create Order with UserId
    const order = await Order.create(
      { userId, totalItems: itemsLength, totalAmount },
      { transaction: t },
    );

    for (const item of itemsLists) {
      // Create and Save OrderItem
      await OrderItem.create(
        {
          quantity: item.quantity,
          customerPrice: item.price,
          productId: item.prodId,
          orderId: order.id,
        },
        { transaction: t },
      );
    }

    const response = await Order.findByPk(order.id, {
      include: [
        { model: User, as: "user", attributes: { exclude: ["password"] } },
        {
          model: OrderItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],

      transaction: t,
    });

    if (!response) {
      throw new AppError("Order not found", 404);
    }
    // End Foreach
    res.status(200).json({
      success: true,
      message: "Order created successfuly",
      data: response,
    });
  });

  return result;
};

// Gets Order
export const getOrders = async (
  req: Request,
  res: Response<ApiResponse<OrderResponseDTO[]>>,
): Promise<void> => {
  const response = await Order.findAll({
    include: [
      { model: User, as: "user", attributes: { exclude: ["password"] } },
      {
        model: OrderItem,
        as: "items",
        include: [{ model: Product, as: "product" }],
      },
    ],
  });

  res.status(200).json({
    success: true,
    message: "Orders fetched successfuly",
    data: response,
  });
};
// Gets Order
export const getOrder = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<OrderResponseDTO>>,
): Promise<void> => {
  const id: number = Number(req.params.id);

  const response = await Order.findByPk(id, {
    include: [
      { model: User, as: "user", attributes: { exclude: ["password"] } },
      {
        model: OrderItem,
        as: "items",
        include: [{ model: Product, as: "product" }],
      },
    ],
  });

  if (!response) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Orders fetched successfuly",
    data: response,
  });
};

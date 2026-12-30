import request from "supertest";
import { jest, describe, it, expect, beforeEach } from "@jest/globals";

import { Request, Response } from "express";
import Category from "../../models/category.model.js";
import sequelize from "../../config/database.js";
import app from "../../app.js";
import { categoryfixture } from "../fixtures/category.fixtures.js";
import { authFixture } from "../fixtures/auth.fixture.js";

describe("Category API", () => {
  let accessToken: string;

  beforeEach(async () => {
    await Category.destroy({
      where: {},
      truncate: true,
      cascade: true,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });
  describe("Auth API", () => {
    it("should create a new user successfuly", async () => {
      const user = await request(app)
        .post("/api/auth/register")
        .send(authFixture.validNewUser);

      expect(user.status).toBe(201);
      expect(user.body.success).toBe(true);
      expect(user.body.message).toBe("User created successfully");
    });

    it("should login user successfuly", async () => {
      const user = await request(app)
        .post("/api/auth/login")
        .send(authFixture.validLogin);

      expect(user.status).toBe(200);
      expect(user.body.success).toBe(true);
      expect(user.body.message).toBe("User logged successfully");
      accessToken = user.body.accessToken;
    });
  });

  // ------------------------------
  // ------------------------------
  // CREATE Category
  // ------------------------------
  // ------------------------------
  describe("Create Category", () => {
    it("should create a new category successfuly", async () => {
      const response = await request(app)
        .post("/api/categories")
        .set("Authorization", `Bearer ${accessToken}`)
        .send(categoryfixture.createValid);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual(
        expect.objectContaining(categoryfixture.createdCategoryResponseValid),
      );

      const category = await Category.findOne({
        where: { name: categoryfixture.createdCategoryResponseValid.name },
      });

      // expect(category).toEqual(
      //   expect(categoryfixture.createdCategoryResponseValid),
      // );
      expect(category?.name).toBe(
        categoryfixture.createdCategoryResponseValid.name,
      );
      expect(category?.description).toBe(null);
      expect(category?.image).toBe(null);
      expect(category).not.toBe(null);
    });
  });
});

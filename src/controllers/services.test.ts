// services.test.ts
import {
  getMeals,
  createMeal,
  getMealById,
  deleteMeal,
} from "./mealController";
import {
  getUsers,
  createUser,
  getUserById,
  deleteUser,
} from "./userController";

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

describe("Meals Service", () => {
  test("getMeals should return meals", () => {
    const req: any = {};
    const res = mockResponse();
    getMeals(req, res);
    expect(res.json).toHaveBeenCalledWith(
      expect.arrayContaining([{ id: 1, name: "Pizza" }])
    );
  });

  test("createMeal should add a meal", () => {
    const req: any = { body: { name: "Pasta" } };
    const res = mockResponse();
    createMeal(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Pasta" })
    );
  });

  test("createMeal should fail without name", () => {
    const req: any = { body: {} };
    const res = mockResponse();
    createMeal(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("getMealById should return a meal", () => {
    const req: any = { params: { id: "1" } };
    const res = mockResponse();
    getMealById(req, res);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, name: "Pizza" })
    );
  });

  test("getMealById should fail with invalid id", () => {
    const req: any = { params: { id: "999" } };
    const res = mockResponse();
    getMealById(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
  });

  test("deleteMeal should delete an existing meal", () => {
    const req: any = { params: { id: "2" } };
    const res = mockResponse();
    deleteMeal(req, res);
    expect(res.status).toHaveBeenCalledWith(204);
  });

  test("deleteMeal should fail with invalid id", () => {
    const req: any = { params: { id: "999" } };
    const res = mockResponse();
    deleteMeal(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
  });
});

describe("Users Service", () => {
  test("getUsers should return users", () => {
    const req: any = {};
    const res = mockResponse();
    getUsers(req, res);
    expect(res.json).toHaveBeenCalledWith(
      expect.arrayContaining([{ id: 1, name: "Alice" }])
    );
  });

  test("createUser should add a user", () => {
    const req: any = { body: { name: "Charlie" } };
    const res = mockResponse();
    createUser(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Charlie" })
    );
  });

  test("createUser should fail without name", () => {
    const req: any = { body: {} };
    const res = mockResponse();
    createUser(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("getUserById should return a user", () => {
    const req: any = { params: { id: "1" } };
    const res = mockResponse();
    getUserById(req, res);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, name: "Alice" })
    );
  });

  test("getUserById should fail with invalid id", () => {
    const req: any = { params: { id: "999" } };
    const res = mockResponse();
    getUserById(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
  });

  test("deleteUser should delete an existing user", () => {
    const req: any = { params: { id: "2" } };
    const res = mockResponse();
    deleteUser(req, res);
    expect(res.status).toHaveBeenCalledWith(204);
  });

  test("deleteUser should fail with invalid id", () => {
    const req: any = { params: { id: "999" } };
    const res = mockResponse();
    deleteUser(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
  });
});

import * as tutorials from "../controllers/tutorial.controller.js";
import express from "express";

export default (app) => {
  let router = express.Router();

  // Create a new tutorials
  router.post("/", tutorials.create);

  // Retrieve all Tutorials
  router.get("/", tutorials.findAll);

  // Retrieve a new tutorials with id
  router.get("/:id", tutorials.findOne);

  // Update a new tutorials with id
  router.put("/:id", tutorials.update);

  // Delete a new tutorials
  router.delete("/", tutorials.deleteAll);

  // Delete a new tutorials with id
  router.delete("/:id", tutorials.deleteOne);

  // Find all published Tutorials
  router.get("/published", tutorials.findAllPublished);

  app.use("/api/tutorials", router);
};

import * as express from "express";
import * as bodyParser from "body-parser";
import { Request, Response } from "express";
import { AppDataSource } from "./data-source";
import { TodoRoutes } from "./todo-routes";

AppDataSource.initialize()
  .then(async () => {
    // create express app
    const app = express();
    app.use(bodyParser.json());

    // cors
    const cors = require("cors");
    app.use(cors());

    const pool = require("../db");

    // register express routes from defined application routes
    TodoRoutes.forEach((route) => {
      (app as any)[route.method](
        route.route,
        (req: Request, res: Response, next: Function) => {
          const result = new (route.controller as any)()[route.action](
            req,
            res,
            next
          );
          if (result instanceof Promise) {
            result.then((result) =>
              result !== null && result !== undefined
                ? res.send(result)
                : undefined
            );
          } else if (result !== null && result !== undefined) {
            res.json(result);
          }
        }
      );
    });

    // middleware
    // start express server
    app.listen(3000, () => {
      console.log("server started on port 3000");
    });
    app.use(express.json());

    // TODO delete when refactored
    // TODO keep examples of both the row and the object for ORM
    // CREATE
    app.post("/todos", async (req, res) => {
      try {
        const { description } = req.body;
        const newTodo = await pool.query(
          "INSERT INTO todo (description) VALUES($1) RETURNING *",
          [description]
        );
        res.json(newTodo.rows);
      } catch (e) {
        console.error(e.message);
      }
    });

    // RETRIEVE ALL
    app.get("/todos", async (req, res) => {
      try {
        const todos = await pool.query("SELECT * FROM todo");
        res.json(todos.rows);
      } catch (e) {
        console.error(e.message);
      }
    });

    // RETRIEVE 1
    app.get("/todos/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const todo = await pool.query("SELECT * FROM todo WHERE id = $1", [id]);
        res.json(todo.rows);
      } catch (e) {
        console.error(e.message);
      }
    });

    // UPDATE
    app.put("/todos/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const { description } = req.body;

        const updatedTodo = await pool.query(
          "UPDATE todo SET description = $1 WHERE id = $2",
          [description, id]
        );
        res.json("Todo was updated!");
      } catch (error) {
        console.error(error);
      }
    });

    // delete
    app.delete("/todos/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const deleteTodo = await pool.query("DELETE FROM todo WHERE id = $1", [
          id,
        ]);
        res.json("Todo was deleted!");
      } catch (e) {
        console.error(e.message);
      }
    });

    console.log(
      "Express server has started on port 3000. Open http://localhost:3000/todos to see results"
    );
  })
  .catch((error) => console.log(error));

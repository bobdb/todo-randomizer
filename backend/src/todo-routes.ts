import { TodoController } from "./controller/TodoController";

export const TodoRoutes = [
  {
    method: "get",
    route: "/todos",
    controller: TodoController,
    action: "all",
  },
  {
    method: "get",
    route: "/todos/:id",
    controller: TodoController,
    action: "one",
  },
  {
    method: "post",
    route: "/todos",
    controller: TodoController,
    action: "save",
  },
  {
    method: "delete",
    route: "/todos/:id",
    controller: TodoController,
    action: "remove",
  },
];

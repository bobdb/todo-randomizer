import { AppDataSource } from "../data-source";
import { Todo } from "../entity/Todo";

export const TodoRepository = AppDataSource.getRepository(Todo).extend({
  findById(id: number) {
    return this.createQueryBuilder("todo")
      .where("todo.id = :id", { id })
      .getOne();
  },
});

export class TodoController {
  todo() {
    return TodoRepository.findById(1);
  }
}

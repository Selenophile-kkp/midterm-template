import { useEffect, useState } from "react";
import todoApi, { hdlDelete, hdlEdit } from "../apis/todoApi";
import useUserStore from "../stores/userStore";

function TodoList() {
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const setTodoList = useUserStore((state) => state.setTodoList);
  const todoList = useUserStore((state) => state.todoList);

  const fetchTodos = async () => {
    try {
      const res = await todoApi.get("/");
      const todoList = res.data;
      setTodoList(todoList);
    } catch (error) {
      console.log(error);
    }
  };

  const hdlSubmit = async () => {
    try {
      const res = await todoApi.post("/", { content: input });
      console.log(res);
      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col items-center gap-8 pt-20">
      <p className="text-4xl font-bold">Todo list</p>
      <form
        className="flex w-full max-w-2xl gap-2 px-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (editingId !== null) {
            await hdlEdit({ id: editingId, content: input });

            setEditingId(null);

            await fetchTodos();
          } else {
            await hdlSubmit();

            await fetchTodos();
          }
        }}
      >
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="New todo"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button type="submit" className="btn btn-neutral">
          {editingId ? "Edit" : "Add Task"}
        </button>
        <button type="button" className="btn btn-error">
          Log out
        </button>
      </form>
      <div className="flex max-h-150 w-[40%] flex-col justify-start gap-3 overflow-y-auto">
        {todoList.map((item, index) => (
          <div
            className="flex w-full items-center justify-between gap-4"
            key={index}
          >
            <input
              type="checkbox"
              className="checkbox checkbox-xl border-4 border-amber-950"
              checked={item.isdone}
              onChange={async () => {
                await hdlEdit({
                  id: item.id,
                  content: item.content,
                  isdone: !item.isdone,
                });

                await fetchTodos();
              }}
            />
            {item.isdone ? (
              <p className="flex-1 line-through">{item.content}</p>
            ) : (
              <p className="flex-1">{item.content}</p>
            )}
            <p className="flex-1">{item.content}</p>
            <button
              className="btn btn-soft btn-warning"
              onClick={(e) => {
                e.preventDefault();
                setEditingId(item.id);
                setInput(item.content);
              }}
            >
              edit
            </button>
            <button
              className="btn btn-neutral"
              onClick={async () => {
                await hdlDelete({ id: item.id });
                await fetchTodos();
              }}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default TodoList;

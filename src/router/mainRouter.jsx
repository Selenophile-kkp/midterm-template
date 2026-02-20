import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Login from "../pages/Login";
import TodoList from "../pages/TodoList";
import PageNotFound from "../pages/PageNotFound";

const mainRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "todo",
        element: <TodoList />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);

export default mainRouter;

import { RouterProvider } from "react-router";
import mainRouter from "./router/mainRouter";

function App() {
  return <RouterProvider router={mainRouter} />;
}

export default App;

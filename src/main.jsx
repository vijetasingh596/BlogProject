import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css"
import { RouterProvider } from "react-router-dom";
import { myRoutes } from "./routes/routing";

createRoot(document.getElementById("root")).render(
    <RouterProvider router={myRoutes}/>
)
import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import App from "../App";
import HomePage from "../pages/HomePage";
import EditPage from "../pages/EditPage";


export let myRoutes=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                path:"/signup",
                element:<Signup/>
            },
            {
                path:"/login",
                element:<Login/>   
            },
            {
                path:"/",
                element:<HomePage/>
            },
            {
                path:"/edit/:id",
                element:<EditPage/>
            }
        ]
            
        
    }
])
import { createBrowserRouter } from "react-router";
import Home from "../Components/Home/Home";
import RootLayout from "../Layout/RootLayout";
import Allproducts from "../Components/Allproducts/Allproducts";
import Register from "../Components/Register/Register";
import Login from "../Components/Login/Login";
import MyProducts from "../Components/My Products/MyProducts";
import MyBids from "../Components/My Bids/MyBids";
import PrivateRoute from "../PrivateRoute/PrivateRoute";

export const router = createBrowserRouter([
    {
        path:'/',
        Component:RootLayout,
        children: [
            {
                index:true,
                Component:Home
            },
            {
                path:'/allProducts',
                Component:Allproducts
            }, 
            {
                path:'/register',
                Component:Register
            },
            {
                path:'/login',
                Component:Login
            },
            {
                path:'/myProducts', 
                element:<PrivateRoute>
                    <MyProducts></MyProducts>
                </PrivateRoute>
            },
            {
                path:'/myBids',
                element:<PrivateRoute>
                    <MyBids></MyBids>
                </PrivateRoute>
            }
        ]
    }
])
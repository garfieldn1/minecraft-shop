import React from "react";
import { useRoutes } from "react-router-dom";
import Error from './Pages/Error/Error';
import Home from './Pages/Home/Home';
import Shop from './Pages/Shop/Shop'
import Cart from "./Pages/Cart/Cart"
import About from "./Pages/About/About"
import Contact from "./Pages/Contact/Contact"
import Profile from "./Pages/Profile/Profile"

export const Routes = () => {
    const PublicRoute = [
        {
            children: [
                { path: "/", element: <Home /> },
                { path: "*", element: <Error /> },
                { path: "/Shop", element: <Shop /> },
                { path: "/Cart", element: <Cart /> },
                { path: "/About", element: <About /> },
                { path: "/Contact", element: <Contact /> },
                { path: "/Profile", element: <Profile /> },
            ],
        },
    ];

    return useRoutes(PublicRoute);
};

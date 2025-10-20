import { createBrowserRouter } from "react-router";
import MAinLayout from "../Layout/MAinLayout";
import Home from "../Page/Home";
import AboutUS from "../Page/AboutUS";
import Profile from "../Page/Profile";
import SingUp from "../Page/SingUp";
import Singin from "../Page/Singin";


export const router = createBrowserRouter([
    {
        path: '/',
        element: <MAinLayout></MAinLayout>,
        children:[
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path: '/about',
                element: <AboutUS></AboutUS>
            },
            {
                path: '/profile',
                element: <Profile></Profile>
            },
            {
                path: '/sing-up',
                element: <SingUp></SingUp>
            },
            {
                path: '/sing-in',
                element: <Singin></Singin>
            }

        ]
    }
])
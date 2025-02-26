import {createBrowserRouter, Navigate} from "react-router-dom";
import React from 'react'

const Home = React.lazy(() => import((`@/pages/home/index.tsx`)))
const Namespace = React.lazy(() => import((`@/pages/namespace/index.tsx`)))
const routes = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to={'/home'} replace/>
    }, {
        path: "/home",
        element: <Home/>,
        children: [
            {
                path: "namespace",
                element: <Namespace/>
            }
        ]
    }, {
        path: "/about",
        element: <div>About</div>
    }, {
        path: "*",
        element: <div>页面不存在</div>
    }
])

export default routes
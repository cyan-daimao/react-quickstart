import {createBrowserRouter} from "react-router-dom";
import React from 'react'

const Index = React.lazy(() => import((`@/pages/index.tsx`)))
const Employee = React.lazy(() => import((`@/pages/employee/index.tsx`)))
const Employees = React.lazy(() => import((`@/pages/employee/employees/index.tsx`)))

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Index/>,
        children: [
            {
                path: "employee",
                element: <Employee/>,
                children: [
                    {
                        path: "employees",
                        element: <Employees/>
                    }
                ]
            }
        ]
    },
    {
        path: "/about",
        element: <div>About</div>
    },
    {
        path: "*",
        element: <div>页面不存在</div>
    }
])

export default routes
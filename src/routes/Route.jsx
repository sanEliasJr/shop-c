import { Route, Routes } from "react-router-dom"
import { LoginPage } from "../pages/login/LoginPage"
import { ProductPage } from "../pages/product/ProductPage"

export const AppRoute = () =>{
    return (
        <Routes>
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/products" element={<ProductPage/>} />
        </Routes>
    )
} 
import React from 'react' 
import { Route, Routes } from 'react-router-dom'
import Homepage from './../../../pages/Homepage'
import Navigation from './../navigation/Navigation'
import Footer from './../footer/Footer'
import Cart from './../cart/Cart'
import Product from './../products/Product'
import ProductDetail from './../productdetail/ProductDetail'
import CheckOut from './../checkout/Checkout'
import Order from './../order/Order'
import OrderDetail from './../order/OrderDetail'

const CustomerRoutes = () => {
  return (
    <div>
        <Navigation />
       <div> 
            <Routes>
                <Route path='/' element={<Homepage />}/>
                <Route path='/cart' element={<Cart />}/>
                <Route path='/:lvl1/:lvl2/:lvl3' element={<Product />}/>
                <Route path='/product/:productId' element={<ProductDetail />}/>
                <Route path='/checkout' element={<CheckOut />}/>
                <Route path='/order' element={<Order />}/>
                <Route path='/order/:orderId' element={<OrderDetail />}/> 
            </Routes>   
       </div>
       <Footer/>
    </div>
  )
}

export default CustomerRoutes
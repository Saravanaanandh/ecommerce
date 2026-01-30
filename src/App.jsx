import { Route, Routes } from 'react-router-dom'
import './App.css' 
import CustomerRoutes from './components/customer/customerRoutes/CustomerRoutes'

function App() { 

  return (
    <div>
       <Routes>
          <Route path='/*' element={<CustomerRoutes/>}/>
          {/* <Route path='/admin'/> */}
       </Routes>
    </div>
  )
}

export default App

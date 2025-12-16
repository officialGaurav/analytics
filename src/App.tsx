import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import DashBoard from './features/dashboard/pages/DashBoard'

function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route element={<AppLayout/>}>
          <Route path='/dashboard' element={<DashBoard/>}/>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
        <Route path='*' element={<div>Page Not found!</div>}/>
      </Routes>
   </BrowserRouter>
  )
}

export default App

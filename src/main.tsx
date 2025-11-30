import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx';
import "./assets/css/tailwind.css";
import { BrowserRouter, Route, Routes } from 'react-router';
import DashboardHome from './routes/Home.tsx';
import AllContracts from './routes/AllContracts.tsx';
import "flag-icons/css/flag-icons.min.css";
import SingleContract from './routes/SingleContract.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route element={<App></App>}>
        <Route path='/' index element={<DashboardHome/>}></Route>
        <Route path='/contracts' element={<AllContracts/>}></Route>
        <Route path='/contracts/:id' element={<SingleContract/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)

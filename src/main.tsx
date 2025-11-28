import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx';
import "./assets/css/tailwind.css";
import { BrowserRouter, Route, Routes } from 'react-router';
import DashboardHome from './routes/Home.tsx';
import ContractsSummary from './routes/ContractsSummary.tsx';
import ContractMenu from './components/Dashboard/ContractMenu.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route element={<App></App>}>
        <Route path='/' index element={<DashboardHome/>}></Route>
        <Route path='/contracts' element={<ContractsSummary/>}></Route>
        <Route path='/contracts/:id' element={<ContractMenu/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)

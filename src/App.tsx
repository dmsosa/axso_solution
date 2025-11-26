import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router'
import Breadcrumbs from './components/Others/Breadcrumbs/Breadcrumbs'

function App() {

  return (
    <>
    <Header></Header>
    <main className='bg-gray-50 min-h-(--content-height) px-5'>
      <Breadcrumbs></Breadcrumbs>
      <Outlet/>
    </main>
    <Footer></Footer>
    </>
  )
}

export default App

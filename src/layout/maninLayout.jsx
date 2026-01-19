import { Outlet } from "react-router-dom"
import Nav from "./Nav"
import Footer from "./Footer"
import TopBar from "./TopBar"

const MainLayout = () => {
  return (
    <>
      <header>
        <TopBar />
        <Nav />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default MainLayout

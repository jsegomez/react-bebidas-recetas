import { Outlet, useLocation } from "react-router-dom"
import DrinkSearchForm from "./components/DrinkSearchForm"
import NavigationMenu from "./components/NavigationMenu"
import logo from "../../assets/images/logo.svg"

export default function Layout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <>
      <header className={ isHomePage ? "bg-header" : "bg-slate-800" }>
        <div className="mx-auto container px-5 py-16">
          <div className="flex justify-between items-center">
            <div>
              <img className="w-32" src={logo} alt="Logotipo" />
            </div>
            <NavigationMenu />
          </div>

          {
            isHomePage && <DrinkSearchForm />
          }
        </div>
      </header>

      <div className="container mx-auto py-16">
        <Outlet />
      </div>
    </>
  )
}
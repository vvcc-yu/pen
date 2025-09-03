import { App } from "antd"
import { HashRouter } from "react-router-dom"
import { Routes, Route } from "react-router-dom"
import routesConfig from "../routes"

function AppIndex() {
  return (
    <App>
      <HashRouter>
        <Routes>
          {routesConfig.map((route) => (
            <Route key={route.path} path={route.path} element={route.component} />
          ))}
        </Routes>
      </HashRouter>
    </App>
  )
}

export default AppIndex

import { Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Properties from './pages/Properties'
import About from './pages/About'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route path="properties" element={<Properties />} />

        <Route path="about" element={<About />} />

        <Route path="login" element={<Login />} />

        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  )
}

export default App
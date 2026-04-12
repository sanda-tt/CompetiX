import { createBrowserRouter, Outlet } from 'react-router-dom'
import MainLayout from '../components/Layout/Layout'
import Home from '../pages/Home'
import Analysis from '../pages/Analysis'
import Report from '../pages/Report'
import Settings from '../pages/Settings'
import { useEffect, useState } from 'react'

// 页面过渡组件
const PageTransition: React.FC = () => {
  const [key, setKey] = useState(0)

  useEffect(() => {
    setKey(prev => prev + 1)
  }, [])

  return (
    <div key={key} className="page-transition">
      <Outlet />
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <MainLayout><PageTransition /></MainLayout>,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/analysis',
        element: <Analysis />,
      },
      {
        path: '/report',
        element: <Report />,
      },
      {
        path: '/settings',
        element: <Settings />,
      },
    ],
  },
])

export default router
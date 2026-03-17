import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TitleBar from './TitleBar'
import { useState, useEffect } from 'react'

export default function Layout() {
  const [currentApp, setCurrentApp] = useState(null)
  const [isTracking, setIsTracking] = useState(true)

  useEffect(() => {
    if (!window.focusflow) return

    window.focusflow.tracking.onCurrent((data) => {
      setCurrentApp(data)
    })

    window.focusflow.tracking.status().then((status) => {
      setIsTracking(status.isTracking)
      if (status.currentSession) {
        setCurrentApp(status.currentSession)
      }
    })
  }, [])

  return (
    <div className="flex flex-col h-screen bg-bg-primary overflow-hidden">
      <TitleBar currentApp={currentApp} isTracking={isTracking} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-bg-primary p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

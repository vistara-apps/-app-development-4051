import React from 'react'
import { 
  Activity, 
  AlertTriangle, 
  Bot, 
  Dashboard, 
  Settings,
  Shield,
  Users
} from 'lucide-react'

const DashboardLayout = ({ children, activeView, onViewChange }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Dashboard },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { id: 'ai-analysis', label: 'AI Analysis', icon: Bot },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-card">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary" />
                <h1 className="text-xl font-bold text-text">DeployGuard AI</h1>
              </div>
              <span className="text-sm text-gray-500 hidden sm:inline">
                Proactive Deployment Health
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Activity className="h-4 w-4 text-success animate-pulse" />
                <span className="hidden sm:inline">System Healthy</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-1">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">DevOps Team</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-surface border-r border-gray-200 min-h-screen hidden lg:block">
          <div className="p-4">
            <ul className="space-y-2">
              {navigationItems.map(item => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onViewChange(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeView === item.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 z-40">
          <div className="flex justify-around py-2">
            {navigationItems.map(item => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex flex-col items-center p-2 rounded-lg ${
                    activeView === item.id
                      ? 'text-primary'
                      : 'text-gray-500'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
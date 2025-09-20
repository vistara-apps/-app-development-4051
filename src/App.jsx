import React, { useState, useEffect } from 'react'
import DashboardLayout from './components/DashboardLayout'
import DeploymentCard from './components/DeploymentCard'
import RiskIndicator from './components/RiskIndicator'
import ActionButtons from './components/ActionButtons'
import NotificationBanner from './components/NotificationBanner'
import AgentChatInterface from './components/AgentChatInterface'
import IncidentCorrelation from './components/IncidentCorrelation'
import MetricsOverview from './components/MetricsOverview'
import { generateMockDeployments, generateMockIncidents } from './services/mockData'
import { analyzeRisk, correlateIncident } from './services/aiService'

function App() {
  const [deployments, setDeployments] = useState([])
  const [incidents, setIncidents] = useState([])
  const [notifications, setNotifications] = useState([])
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedDeployment, setSelectedDeployment] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    // Initialize with mock data
    const mockDeployments = generateMockDeployments()
    const mockIncidents = generateMockIncidents()
    
    setDeployments(mockDeployments)
    setIncidents(mockIncidents)
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setDeployments(prev => {
        const updated = [...prev]
        // Randomly update deployment statuses
        const randomIndex = Math.floor(Math.random() * updated.length)
        if (updated[randomIndex] && updated[randomIndex].status === 'in_progress') {
          updated[randomIndex] = {
            ...updated[randomIndex],
            status: Math.random() > 0.7 ? 'failed' : 'success',
            endTime: new Date().toISOString()
          }
          
          // Add notification for status change
          setNotifications(prev => [...prev, {
            id: Date.now(),
            type: updated[randomIndex].status === 'success' ? 'success' : 'error',
            message: `Deployment ${updated[randomIndex].serviceName} ${updated[randomIndex].status}`,
            timestamp: new Date().toISOString()
          }])
        }
        return updated
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleRiskAssessment = async (deployment) => {
    setIsAnalyzing(true)
    setSelectedDeployment(deployment)
    
    try {
      const riskAnalysis = await analyzeRisk(deployment)
      setDeployments(prev => prev.map(d => 
        d.deploymentId === deployment.deploymentId 
          ? { ...d, riskScore: riskAnalysis.riskScore, recommendations: riskAnalysis.recommendations }
          : d
      ))
      
      setNotifications(prev => [...prev, {
        id: Date.now(),
        type: riskAnalysis.riskScore > 70 ? 'warning' : 'success',
        message: `Risk assessment complete for ${deployment.serviceName}: ${riskAnalysis.riskScore}% risk`,
        timestamp: new Date().toISOString()
      }])
    } catch (error) {
      setNotifications(prev => [...prev, {
        id: Date.now(),
        type: 'error',
        message: 'Risk assessment failed',
        timestamp: new Date().toISOString()
      }])
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleRollback = async (deployment) => {
    setNotifications(prev => [...prev, {
      id: Date.now(),
      type: 'warning',
      message: `Initiating rollback for ${deployment.serviceName}...`,
      timestamp: new Date().toISOString()
    }])

    // Simulate rollback process
    setTimeout(() => {
      setDeployments(prev => prev.map(d => 
        d.deploymentId === deployment.deploymentId 
          ? { ...d, rollbackStatus: 'completed', status: 'success' }
          : d
      ))
      
      setNotifications(prev => [...prev, {
        id: Date.now(),
        type: 'success',
        message: `Rollback completed successfully for ${deployment.serviceName}`,
        timestamp: new Date().toISOString()
      }])
    }, 3000)
  }

  const handleIncidentCorrelation = async (incident) => {
    const correlation = await correlateIncident(incident, deployments)
    setNotifications(prev => [...prev, {
      id: Date.now(),
      type: 'warning',
      message: `Found ${correlation.relatedDeployments.length} potentially related deployments`,
      timestamp: new Date().toISOString()
    }])
  }

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <DashboardLayout activeView={activeView} onViewChange={setActiveView}>
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {notifications.slice(-3).map(notification => (
          <NotificationBanner
            key={notification.id}
            variant={notification.type}
            message={notification.message}
            onDismiss={() => dismissNotification(notification.id)}
          />
        ))}
      </div>

      {activeView === 'dashboard' && (
        <div className="space-y-6">
          {/* Metrics Overview */}
          <MetricsOverview deployments={deployments} incidents={incidents} />
          
          {/* Active Deployments */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Active Deployments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deployments.filter(d => d.status === 'in_progress').map(deployment => (
                <DeploymentCard
                  key={deployment.deploymentId}
                  deployment={deployment}
                  variant="overview"
                  onRiskAssessment={() => handleRiskAssessment(deployment)}
                  onRollback={() => handleRollback(deployment)}
                />
              ))}
            </div>
          </div>

          {/* Recent Deployments */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Recent Deployments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deployments.filter(d => d.status !== 'in_progress').slice(0, 6).map(deployment => (
                <DeploymentCard
                  key={deployment.deploymentId}
                  deployment={deployment}
                  variant="overview"
                  onRiskAssessment={() => handleRiskAssessment(deployment)}
                  onRollback={() => handleRollback(deployment)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === 'incidents' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Incident Correlation</h2>
          <IncidentCorrelation 
            incidents={incidents} 
            deployments={deployments}
            onCorrelate={handleIncidentCorrelation}
          />
        </div>
      )}

      {activeView === 'ai-analysis' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">AI Analysis</h2>
          <AgentChatInterface 
            variant="analysis"
            deployments={deployments}
            isAnalyzing={isAnalyzing}
            selectedDeployment={selectedDeployment}
          />
        </div>
      )}
    </DashboardLayout>
  )
}

export default App
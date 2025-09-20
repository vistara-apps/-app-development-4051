import React from 'react'
import { 
  Clock, 
  GitCommit, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Loader2,
  Calendar
} from 'lucide-react'
import RiskIndicator from './RiskIndicator'
import ActionButtons from './ActionButtons'

const DeploymentCard = ({ deployment, variant = 'overview', onRiskAssessment, onRollback }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success" />
      case 'failed':
        return <XCircle className="h-5 w-5 text-danger" />
      case 'in_progress':
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />
      default:
        return <Clock className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'border-success bg-green-50'
      case 'failed':
        return 'border-danger bg-red-50'
      case 'in_progress':
        return 'border-primary bg-blue-50 animate-pulse-glow'
      default:
        return 'border-gray-200 bg-surface'
    }
  }

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A'
    return new Date(timestamp).toLocaleTimeString()
  }

  const formatDuration = (start, end) => {
    if (!start || !end) return 'N/A'
    const duration = new Date(end) - new Date(start)
    return `${Math.round(duration / 1000)}s`
  }

  if (variant === 'alert') {
    return (
      <div className={`border-l-4 border-danger bg-red-50 p-4 rounded-r-lg shadow-card`}>
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-danger mt-0.5" />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-danger">{deployment.serviceName}</h4>
            <p className="text-sm text-gray-600 mt-1">{deployment.commitHash?.slice(0, 8)}</p>
            <div className="mt-2">
              <RiskIndicator score={deployment.riskScore} variant="high" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`border-2 rounded-lg p-4 shadow-card transition-all hover:shadow-modal ${getStatusColor(deployment.status)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getStatusIcon(deployment.status)}
          <h3 className="font-semibold text-lg">{deployment.serviceName}</h3>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          deployment.status === 'success' ? 'bg-success text-white' :
          deployment.status === 'failed' ? 'bg-danger text-white' :
          deployment.status === 'in_progress' ? 'bg-primary text-white' :
          'bg-gray-200 text-gray-700'
        }`}>
          {deployment.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <GitCommit className="h-4 w-4" />
          <span className="font-mono">{deployment.commitHash?.slice(0, 8)}</span>
          <span>v{deployment.version}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="h-4 w-4" />
          <span>Started: {formatTime(deployment.startTime)}</span>
        </div>
        
        {deployment.endTime && (
          <div className="text-sm text-gray-600">
            Duration: {formatDuration(deployment.startTime, deployment.endTime)}
          </div>
        )}
      </div>

      {deployment.riskScore !== undefined && (
        <div className="mb-4">
          <RiskIndicator 
            score={deployment.riskScore} 
            variant={deployment.riskScore > 70 ? 'high' : deployment.riskScore > 40 ? 'medium' : 'low'} 
          />
        </div>
      )}

      {deployment.recommendations && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium mb-2">AI Recommendations:</h4>
          <ul className="text-xs space-y-1">
            {deployment.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-1">
                <span className="text-primary">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ActionButtons
        deployment={deployment}
        onRiskAssessment={onRiskAssessment}
        onRollback={onRollback}
        variant={deployment.status === 'failed' ? 'rollback' : 'viewLogs'}
      />
    </div>
  )
}

export default DeploymentCard
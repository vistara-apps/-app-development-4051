import React from 'react'
import { 
  RotateCcw, 
  FileText, 
  Brain, 
  Play, 
  Pause,
  ExternalLink
} from 'lucide-react'

const ActionButtons = ({ deployment, onRiskAssessment, onRollback, variant = 'viewLogs' }) => {
  const baseButtonClass = "inline-flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"

  const buttons = {
    rollback: (
      <button
        onClick={() => onRollback(deployment)}
        className={`${baseButtonClass} bg-danger text-white hover:bg-red-700 focus:ring-danger`}
        disabled={deployment.rollbackStatus === 'in_progress'}
      >
        <RotateCcw className="h-4 w-4" />
        <span>
          {deployment.rollbackStatus === 'in_progress' ? 'Rolling back...' : 
           deployment.rollbackStatus === 'completed' ? 'Rolled back' : 'Rollback'}
        </span>
      </button>
    ),
    remediate: (
      <button
        className={`${baseButtonClass} bg-warning text-white hover:bg-orange-600 focus:ring-warning`}
      >
        <FileText className="h-4 w-4" />
        <span>Remediate</span>
      </button>
    ),
    viewLogs: (
      <button
        className={`${baseButtonClass} bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500`}
      >
        <ExternalLink className="h-4 w-4" />
        <span>View Logs</span>
      </button>
    ),
    analyze: (
      <button
        onClick={() => onRiskAssessment(deployment)}
        className={`${baseButtonClass} bg-primary text-white hover:bg-blue-700 focus:ring-primary`}
        disabled={deployment.riskScore !== undefined}
      >
        <Brain className="h-4 w-4" />
        <span>
          {deployment.riskScore !== undefined ? 'Analyzed' : 'AI Analysis'}
        </span>
      </button>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {buttons.analyze}
      
      {deployment.status === 'failed' && buttons.rollback}
      
      {deployment.status === 'failed' && buttons.remediate}
      
      {buttons.viewLogs}
    </div>
  )
}

export default ActionButtons
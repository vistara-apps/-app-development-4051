import React from 'react'
import { AlertTriangle, Shield, CheckCircle } from 'lucide-react'

const RiskIndicator = ({ score, variant }) => {
  const getRiskLevel = (score) => {
    if (score >= 70) return 'high'
    if (score >= 40) return 'medium'
    return 'low'
  }

  const level = variant || getRiskLevel(score)

  const getConfig = (level) => {
    switch (level) {
      case 'high':
        return {
          color: 'text-danger',
          bgColor: 'bg-red-100',
          borderColor: 'border-danger',
          icon: AlertTriangle,
          label: 'High Risk',
          textColor: 'text-red-800'
        }
      case 'medium':
        return {
          color: 'text-warning',
          bgColor: 'bg-orange-100',
          borderColor: 'border-warning',
          icon: Shield,
          label: 'Medium Risk',
          textColor: 'text-orange-800'
        }
      case 'low':
        return {
          color: 'text-success',
          bgColor: 'bg-green-100',
          borderColor: 'border-success',
          icon: CheckCircle,
          label: 'Low Risk',
          textColor: 'text-green-800'
        }
      default:
        return {
          color: 'text-gray-500',
          bgColor: 'bg-gray-100',
          borderColor: 'border-gray-300',
          icon: Shield,
          label: 'Unknown',
          textColor: 'text-gray-700'
        }
    }
  }

  const config = getConfig(level)
  const Icon = config.icon

  return (
    <div className={`flex items-center space-x-2 p-2 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      <Icon className={`h-4 w-4 ${config.color}`} />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <span className={`text-sm font-medium ${config.textColor}`}>
            {config.label}
          </span>
          {score !== undefined && (
            <span className={`text-sm font-bold ${config.textColor}`}>
              {score}%
            </span>
          )}
        </div>
        {score !== undefined && (
          <div className="mt-1">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  level === 'high' ? 'bg-danger' :
                  level === 'medium' ? 'bg-warning' :
                  'bg-success'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RiskIndicator
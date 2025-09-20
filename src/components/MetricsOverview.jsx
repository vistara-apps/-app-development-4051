import React from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Clock, 
  Shield,
  AlertCircle
} from 'lucide-react'

const MetricsOverview = ({ deployments, incidents }) => {
  const calculateMetrics = () => {
    const totalDeployments = deployments.length
    const successfulDeployments = deployments.filter(d => d.status === 'success').length
    const failedDeployments = deployments.filter(d => d.status === 'failed').length
    const inProgressDeployments = deployments.filter(d => d.status === 'in_progress').length
    
    const successRate = totalDeployments > 0 ? (successfulDeployments / totalDeployments * 100) : 0
    
    const avgRiskScore = deployments
      .filter(d => d.riskScore !== undefined)
      .reduce((sum, d) => sum + d.riskScore, 0) / 
      deployments.filter(d => d.riskScore !== undefined).length || 0

    const activeIncidents = incidents.filter(i => i.status !== 'resolved').length
    
    return {
      totalDeployments,
      successfulDeployments,
      failedDeployments,
      inProgressDeployments,
      successRate,
      avgRiskScore,
      activeIncidents
    }
  }

  const metrics = calculateMetrics()

  const MetricCard = ({ title, value, icon: Icon, trend, trendValue, color = 'primary' }) => {
    const colorClasses = {
      primary: 'text-primary bg-blue-50 border-blue-200',
      success: 'text-success bg-green-50 border-green-200',
      danger: 'text-danger bg-red-50 border-red-200',
      warning: 'text-warning bg-orange-50 border-orange-200'
    }

    return (
      <div className="bg-surface rounded-lg shadow-card border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-5 w-5" />
          </div>
          {trend && (
            <div className={`flex items-center space-x-1 text-sm ${
              trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-gray-500'
            }`}>
              {trend === 'up' ? <TrendingUp className="h-4 w-4" /> : 
               trend === 'down' ? <TrendingDown className="h-4 w-4" /> : null}
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <h3 className="text-2xl font-bold">{value}</h3>
          <p className="text-sm text-gray-600">{title}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <MetricCard
        title="Active Deployments"
        value={metrics.inProgressDeployments}
        icon={Activity}
        trend={metrics.inProgressDeployments > 0 ? 'up' : null}
        trendValue={metrics.inProgressDeployments > 0 ? 'In Progress' : 'None'}
        color="primary"
      />
      
      <MetricCard
        title="Success Rate"
        value={`${Math.round(metrics.successRate)}%`}
        icon={Shield}
        trend={metrics.successRate >= 90 ? 'up' : metrics.successRate >= 70 ? null : 'down'}
        trendValue={metrics.successRate >= 90 ? 'Excellent' : metrics.successRate >= 70 ? 'Good' : 'Needs Attention'}
        color={metrics.successRate >= 90 ? 'success' : metrics.successRate >= 70 ? 'warning' : 'danger'}
      />
      
      <MetricCard
        title="Avg Risk Score"
        value={`${Math.round(metrics.avgRiskScore)}%`}
        icon={AlertCircle}
        trend={metrics.avgRiskScore <= 30 ? 'down' : metrics.avgRiskScore <= 60 ? null : 'up'}
        trendValue={metrics.avgRiskScore <= 30 ? 'Low Risk' : metrics.avgRiskScore <= 60 ? 'Moderate' : 'High Risk'}
        color={metrics.avgRiskScore <= 30 ? 'success' : metrics.avgRiskScore <= 60 ? 'warning' : 'danger'}
      />
      
      <MetricCard
        title="Active Incidents"
        value={metrics.activeIncidents}
        icon={AlertCircle}
        trend={metrics.activeIncidents === 0 ? 'down' : 'up'}
        trendValue={metrics.activeIncidents === 0 ? 'All Clear' : 'Investigating'}
        color={metrics.activeIncidents === 0 ? 'success' : 'danger'}
      />
    </div>
  )
}

export default MetricsOverview
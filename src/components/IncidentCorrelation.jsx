import React, { useState } from 'react'
import { AlertTriangle, Clock, ExternalLink, GitCommit, TrendingUp } from 'lucide-react'

const IncidentCorrelation = ({ incidents, deployments, onCorrelate }) => {
  const [selectedIncident, setSelectedIncident] = useState(null)
  const [correlationResults, setCorrelationResults] = useState(null)

  const handleCorrelate = async (incident) => {
    setSelectedIncident(incident)
    
    // Simulate correlation analysis
    const relatedDeployments = deployments.filter(deployment => {
      const incidentTime = new Date(incident.startTime)
      const deploymentTime = new Date(deployment.startTime)
      const timeDiff = Math.abs(incidentTime - deploymentTime) / (1000 * 60) // minutes
      
      return (
        timeDiff <= 30 && // Within 30 minutes
        (deployment.serviceName === incident.serviceName || 
         deployment.status === 'failed')
      )
    })

    const results = {
      incident,
      relatedDeployments,
      confidence: relatedDeployments.length > 0 ? 85 : 20,
      timeline: [
        ...relatedDeployments.map(d => ({
          type: 'deployment',
          timestamp: d.startTime,
          title: `${d.serviceName} deployment started`,
          status: d.status
        })),
        {
          type: 'incident',
          timestamp: incident.startTime,
          title: `Incident: ${incident.serviceName}`,
          severity: incident.severity
        }
      ].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    }

    setCorrelationResults(results)
    onCorrelate(incident)
  }

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'text-danger bg-red-100 border-red-200'
      case 'high':
        return 'text-warning bg-orange-100 border-orange-200'
      case 'medium':
        return 'text-primary bg-blue-100 border-blue-200'
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Incidents List */}
      <div className="bg-surface rounded-lg shadow-card border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Recent Incidents</h3>
          <p className="text-sm text-gray-600 mt-1">
            Click on an incident to analyze correlation with deployments
          </p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {incidents.map(incident => (
            <div
              key={incident.incidentId}
              className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleCorrelate(incident)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-danger mt-0.5" />
                  <div>
                    <h4 className="font-medium">{incident.serviceName}</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {incident.potentialRootCause || 'Root cause under investigation'}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(incident.startTime).toLocaleString()}</span>
                      </div>
                      <span className={`px-2 py-1 rounded border font-medium ${getSeverityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Correlation Results */}
      {correlationResults && (
        <div className="bg-surface rounded-lg shadow-card border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Correlation Analysis</h3>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  {correlationResults.confidence}% Confidence
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {/* Timeline */}
            <div>
              <h4 className="font-medium mb-3">Event Timeline</h4>
              <div className="space-y-3">
                {correlationResults.timeline.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-3 h-3 rounded-full mt-1 ${
                      event.type === 'incident' ? 'bg-danger' : 
                      event.status === 'success' ? 'bg-success' :
                      event.status === 'failed' ? 'bg-danger' : 'bg-primary'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{event.title}</span>
                        <span className="text-sm text-gray-500">
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      {event.type === 'deployment' && (
                        <div className="text-sm text-gray-600 mt-1">
                          Status: {event.status}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Deployments */}
            {correlationResults.relatedDeployments.length > 0 && (
              <div>
                <h4 className="font-medium mb-3">Related Deployments</h4>
                <div className="space-y-2">
                  {correlationResults.relatedDeployments.map(deployment => (
                    <div
                      key={deployment.deploymentId}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <GitCommit className="h-4 w-4 text-gray-500" />
                        <div>
                          <span className="font-medium">{deployment.serviceName}</span>
                          <span className="text-sm text-gray-600 ml-2">
                            {deployment.commitHash?.slice(0, 8)}
                          </span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        deployment.status === 'success' ? 'bg-success text-white' :
                        deployment.status === 'failed' ? 'bg-danger text-white' :
                        'bg-primary text-white'
                      }`}>
                        {deployment.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Suggestions */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">AI Recommendations</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                {correlationResults.confidence > 70 ? (
                  <>
                    <li>• Strong correlation detected - consider immediate rollback</li>
                    <li>• Review deployment logs for error patterns</li>
                    <li>• Implement additional health checks before future deployments</li>
                  </>
                ) : (
                  <>
                    <li>• Weak correlation - investigate other potential causes</li>
                    <li>• Monitor system metrics for anomalies</li>
                    <li>• Review recent infrastructure changes</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default IncidentCorrelation
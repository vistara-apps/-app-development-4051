export const generateMockDeployments = () => {
  const services = ['user-service', 'payment-service', 'notification-service', 'auth-service', 'api-gateway', 'data-processor']
  const statuses = ['success', 'failed', 'in_progress']
  const deployments = []

  for (let i = 0; i < 12; i++) {
    const startTime = new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
    const status = i < 3 ? 'in_progress' : statuses[Math.floor(Math.random() * statuses.length)]
    const endTime = status !== 'in_progress' ? new Date(new Date(startTime).getTime() + Math.random() * 60 * 60 * 1000).toISOString() : null

    deployments.push({
      deploymentId: `deploy-${1000 + i}`,
      serviceName: services[i % services.length],
      version: `v${Math.floor(Math.random() * 3) + 1}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`,
      commitHash: Math.random().toString(36).substring(2, 10),
      startTime,
      endTime,
      status,
      riskScore: Math.random() > 0.5 ? Math.floor(Math.random() * 100) : undefined,
      associatedIncidentIds: status === 'failed' ? [`incident-${Math.floor(Math.random() * 1000)}`] : [],
      rollbackStatus: status === 'failed' && Math.random() > 0.5 ? 'available' : null,
      ciPipelineId: `pipeline-${Math.floor(Math.random() * 100)}`,
      recommendations: Math.random() > 0.7 ? [
        'Consider deploying during low-traffic hours',
        'Implement gradual rollout strategy',
        'Add additional health checks'
      ] : undefined
    })
  }

  return deployments
}

export const generateMockIncidents = () => {
  const services = ['user-service', 'payment-service', 'notification-service', 'auth-service']
  const severities = ['Critical', 'High', 'Medium', 'Low']
  const incidents = []

  for (let i = 0; i < 6; i++) {
    const startTime = new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
    const status = Math.random() > 0.3 ? 'resolved' : 'investigating'
    const endTime = status === 'resolved' ? new Date(new Date(startTime).getTime() + Math.random() * 4 * 60 * 60 * 1000).toISOString() : null

    incidents.push({
      incidentId: `incident-${2000 + i}`,
      serviceName: services[i % services.length],
      startTime,
      endTime,
      status,
      severity: severities[Math.floor(Math.random() * severities.length)],
      potentialRootCause: [
        'Database connection timeout',
        'Memory leak in application',
        'Third-party service degradation',
        'Configuration error',
        'Network connectivity issues'
      ][Math.floor(Math.random() * 5)]
    })
  }

  return incidents
}
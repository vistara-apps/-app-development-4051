import React, { useState, useRef, useEffect } from 'react'
import { Bot, Send, Loader2, Brain, FileText } from 'lucide-react'

const AgentChatInterface = ({ variant = 'analysis', deployments, isAnalyzing, selectedDeployment }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello! I\'m your AI deployment assistant. I can help analyze risks, suggest remediation strategies, and provide insights about your deployments. What would you like to know?',
      timestamp: new Date().toISOString()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (selectedDeployment && isAnalyzing) {
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'assistant',
        content: `Analyzing deployment for ${selectedDeployment.serviceName}... I'm examining code changes, historical patterns, and system metrics to assess potential risks.`,
        timestamp: new Date().toISOString()
      }])
    }
  }, [selectedDeployment, isAnalyzing])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = {
        risk: `Based on my analysis, I've identified several risk factors:

• **Database Migration**: The current deployment includes schema changes that could impact data integrity
• **High Traffic Period**: Deployment scheduled during peak hours (87% higher risk)
• **Recent Similar Failures**: 2 similar deployments failed in the past week
• **Dependency Updates**: 3 critical dependencies updated with breaking changes

**Recommendation**: Consider scheduling during low-traffic hours and implementing a gradual rollout strategy.`,
        
        incident: `I've correlated the recent incident with deployment activities:

• **Timeline Match**: Incident started 3 minutes after ${selectedDeployment?.serviceName || 'user-service'} deployment
• **Error Pattern**: Similar error signatures in logs from previous failed deployments
• **Resource Impact**: Memory usage spiked by 340% post-deployment

**Suggested Actions**:
1. Immediate rollback to previous stable version
2. Review memory allocation in new deployment
3. Implement additional monitoring for memory leaks`,

        default: `I can help you with various deployment-related tasks:

• **Risk Assessment**: Analyze potential deployment risks
• **Incident Correlation**: Link incidents to deployment activities  
• **Remediation Strategies**: Suggest fixes for common issues
• **Performance Impact**: Predict resource usage changes
• **Rollback Planning**: Create safe rollback procedures

What specific aspect would you like me to analyze?`
      }

      const content = inputValue.toLowerCase().includes('risk') ? responses.risk :
                     inputValue.toLowerCase().includes('incident') ? responses.incident :
                     responses.default

      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content,
        timestamp: new Date().toISOString()
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatMessage = (content) => {
    return content.split('\n').map((line, index) => (
      <div key={index}>
        {line.includes('**') ? (
          <span dangerouslySetInnerHTML={{
            __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          }} />
        ) : (
          line
        )}
      </div>
    ))
  }

  const quickActions = [
    { label: 'Analyze Risk Factors', action: () => setInputValue('Analyze the risk factors for the current deployment') },
    { label: 'Incident Correlation', action: () => setInputValue('Correlate recent incidents with deployments') },
    { label: 'Rollback Strategy', action: () => setInputValue('Suggest a rollback strategy for failed deployment') },
    { label: 'Performance Impact', action: () => setInputValue('What is the performance impact of recent deployments?') }
  ]

  return (
    <div className="bg-surface rounded-lg shadow-card border border-gray-200 h-96 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-primary rounded-lg">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">AI Deployment Assistant</h3>
            <p className="text-sm text-gray-500">
              {variant === 'analysis' ? 'Risk Analysis & Insights' : 'Remediation Playbooks'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.type === 'user' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              <div className="text-sm">
                {formatMessage(message.content)}
              </div>
              <div className={`text-xs mt-1 ${
                message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex items-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                <span className="text-sm text-gray-500">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="border-t border-gray-200 p-2">
        <div className="flex flex-wrap gap-2 mb-2">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about deployments, risks, or incidents..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentChatInterface
import React, { useEffect, useState } from 'react'
import { X, CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react'

const NotificationBanner = ({ variant = 'success', message, onDismiss, autoHide = true }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onDismiss, 250) // Wait for fade out animation
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [autoHide, onDismiss])

  const getConfig = (variant) => {
    switch (variant) {
      case 'success':
        return {
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          textColor: 'text-green-800',
          icon: CheckCircle,
          iconColor: 'text-green-400'
        }
      case 'error':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          textColor: 'text-red-800',
          icon: XCircle,
          iconColor: 'text-red-400'
        }
      case 'warning':
        return {
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
          textColor: 'text-orange-800',
          icon: AlertTriangle,
          iconColor: 'text-orange-400'
        }
      case 'info':
        return {
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-800',
          icon: Info,
          iconColor: 'text-blue-400'
        }
      default:
        return {
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          textColor: 'text-gray-800',
          icon: Info,
          iconColor: 'text-gray-400'
        }
    }
  }

  const config = getConfig(variant)
  const Icon = config.icon

  return (
    <div className={`transform transition-all duration-250 ease-out ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className={`border rounded-lg p-4 shadow-card ${config.bgColor} ${config.borderColor}`}>
        <div className="flex items-start space-x-3">
          <Icon className={`h-5 w-5 mt-0.5 ${config.iconColor}`} />
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-medium ${config.textColor}`}>
              {message}
            </p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onDismiss, 250)
            }}
            className={`${config.textColor} hover:opacity-75 transition-opacity`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotificationBanner
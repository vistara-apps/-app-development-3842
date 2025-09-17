import React from 'react'

const SkeletonLoader = ({ className = "", children }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {children}
    </div>
  )
}

export const SkeletonCard = ({ className = "" }) => (
  <SkeletonLoader className={className}>
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="h-4 bg-bg rounded w-1/4 mb-4"></div>
      <div className="h-8 bg-bg rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-bg rounded w-1/3"></div>
    </div>
  </SkeletonLoader>
)

export const SkeletonChart = ({ className = "" }) => (
  <SkeletonLoader className={className}>
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div className="h-5 bg-bg rounded w-1/3"></div>
        <div className="h-4 bg-bg rounded w-16"></div>
      </div>
      <div className="h-64 bg-bg rounded-lg"></div>
    </div>
  </SkeletonLoader>
)

export const SkeletonNotification = ({ className = "" }) => (
  <SkeletonLoader className={className}>
    <div className="p-3 rounded-lg bg-surface border border-surface">
      <div className="flex items-start space-x-3">
        <div className="w-4 h-4 bg-bg rounded mt-0.5 flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <div className="h-4 bg-bg rounded w-full mb-2"></div>
          <div className="h-3 bg-bg rounded w-1/2"></div>
        </div>
        <div className="w-2 h-2 bg-bg rounded-full flex-shrink-0 mt-1"></div>
      </div>
    </div>
  </SkeletonLoader>
)

export const SkeletonStats = ({ className = "" }) => (
  <SkeletonLoader className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="bg-surface rounded-xl p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 bg-bg rounded-lg"></div>
          <div className="h-4 bg-bg rounded w-12"></div>
        </div>
        <div className="h-3 bg-bg rounded w-20 mb-2"></div>
        <div className="h-6 bg-bg rounded w-16"></div>
      </div>
    ))}
  </SkeletonLoader>
)

export default SkeletonLoader
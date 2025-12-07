'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { 
  BarChart3, 
  TrendingUp, 
  Edit3, 
  Save, 
  X, 
  RefreshCw,
  FileText,
  Video,
  Music,
  GamepadIcon
} from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'

interface LandingStats {
  _id: string
  type: string
  title: string
  count: number
  isActive: boolean
}

export default function LandingStatsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<LandingStats[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValues, setEditValues] = useState<{ title: string; count: number }>({ title: '', count: 0 })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role === 'admin') {
        setUser(parsedUser)
        fetchLandingStats()
      } else {
        router.push('/dashboard')
      }
    } else {
      router.push('/auth/signin')
    }
  }, [router])

  const fetchLandingStats = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/landing-stats`)
      const data = await response.json()
      
      if (data.success) {
        setStats(data.data)
      } else {
        console.error('Failed to fetch landing stats:', data.message)
      }
    } catch (error) {
      console.error('Error fetching landing stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshStats = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/landing-stats/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`
        }
      })
      const data = await response.json()
      
      if (data.success) {
        setStats(data.data)
      } else {
        console.error('Failed to refresh landing stats:', data.message)
      }
    } catch (error) {
      console.error('Error refreshing landing stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (stat: LandingStats) => {
    setEditingId(stat._id)
    setEditValues({ title: stat.title, count: stat.count })
  }

  const handleSave = async (type: string) => {
    try {
      setUpdating(true)
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/landing-stats/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`
        },
        body: JSON.stringify({
          type,
          title: editValues.title,
          count: editValues.count
        })
      })

      const data = await response.json()
      
      if (data.success) {
        await fetchLandingStats()
        setEditingId(null)
      } else {
        console.error('Failed to update stat:', data.message)
      }
    } catch (error) {
      console.error('Error updating stat:', error)
    } finally {
      setUpdating(false)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditValues({ title: '', count: 0 })
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'audios_videos':
        return Video
      case 'stuti_satsang':
        return Music
      case 'downloadable_pdfs':
        return FileText
      case 'activities_games':
        return GamepadIcon
      default:
        return BarChart3
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'audios_videos':
        return 'bg-blue-500'
      case 'stuti_satsang':
        return 'bg-purple-500'
      case 'downloadable_pdfs':
        return 'bg-green-500'
      case 'activities_games':
        return 'bg-orange-500'
      default:
        return 'bg-gray-500'
    }
  }

  if (!user) {
    return <LoadingSpinner />
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Landing Page Statistics</h1>
            <p className="text-gray-600 mt-2">
              Manage and monitor your landing page content statistics
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={refreshStats}
              disabled={loading}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Auto Refresh</span>
            </button>
            <button
              onClick={fetchLandingStats}
              disabled={loading}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Reload</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = getIcon(stat.type)
              const isEditing = editingId === stat._id
              
              return (
                <motion.div
                  key={stat._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${getColor(stat.type)} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {!isEditing && (
                      <button
                        onClick={() => handleEdit(stat)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          value={editValues.title}
                          onChange={(e) => setEditValues({ ...editValues, title: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Count
                        </label>
                        <input
                          type="number"
                          value={editValues.count}
                          onChange={(e) => setEditValues({ ...editValues, count: parseInt(e.target.value) || 0 })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleSave(stat.type)}
                          disabled={updating}
                          className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save</span>
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {stat.count.toLocaleString()}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {stat.title}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-1 text-sm text-green-600">
                          <TrendingUp className="w-4 h-4" />
                          <span>Active</span>
                        </div>
                        {(stat.type === 'audios_videos' || stat.type === 'downloadable_pdfs' || stat.type === 'activities_games') && (
                          <div className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            Auto
                          </div>
                        )}
                        {stat.type === 'stuti_satsang' && (
                          <div className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
                            Manual
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}

        {stats.length === 0 && !loading && (
          <div className="text-center py-12">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Statistics Found</h3>
            <p className="text-gray-600">
              Landing page statistics will appear here once they are initialized.
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
import React, { useState, useEffect } from 'react'
import { Store, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function Dashboard() {
  const [store, setStore] = useState(null)
  const [loading, setLoading] = useState(true)
  const storeId = localStorage.getItem('storeId')

  useEffect(() => {
    fetchStore()
  }, [])

  const fetchStore = async () => {
    try {
      const response = await axios.get(`/api/store/${storeId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
      })
      setStore(response.data)
    } catch (error) {
      toast.error('Failed to load store information')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome to Your Store
          </h1>
          <p className="text-gray-600">
            {store?.storeName} - Manage your business from WhatsApp
          </p>
        </div>

        {/* Store Info */}
        {store && (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow p-8">
              <div className="flex items-center gap-4 mb-6">
                <Store className="text-green-600" size={32} />
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {store.storeName}
                  </h2>
                  <p className="text-gray-600">{store.city}, {store.state}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 text-sm">Owner</p>
                  <p className="font-semibold">{store.ownerName}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Email</p>
                  <p className="font-semibold">{store.email}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Phone</p>
                  <p className="font-semibold">{store.phoneNumber}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Address</p>
                  <p className="font-semibold">{store.address}</p>
                </div>
              </div>
            </div>

            {/* Bot Status */}
            <div className="bg-white rounded-lg shadow p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                WhatsApp Bot Status
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-semibold">Bot Status</span>
                  <span className={`px-4 py-2 rounded-full font-bold ${
                    store.isBotEnabled
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {store.isBotEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>

                {store.isBotEnabled && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-700 font-semibold mb-2">WhatsApp Number</p>
                    <p className="text-lg font-mono">{store.whatsAppPhoneNumber}</p>
                  </div>
                )}

                <a
                  href="/bot-setup"
                  className="w-full btn-primary text-center block mt-6"
                >
                  {store.isBotEnabled ? 'Update Bot' : 'Setup Bot'}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Products</h3>
              <ShoppingCart className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-800">—</p>
            <p className="text-gray-600 text-sm mt-2">Manage your inventory</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Invoices</h3>
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-800">—</p>
            <p className="text-gray-600 text-sm mt-2">View recent invoices</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Customers</h3>
              <Users className="text-purple-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-800">—</p>
            <p className="text-gray-600 text-sm mt-2">Manage customers</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Team</h3>
              <Users className="text-orange-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-800">—</p>
            <p className="text-gray-600 text-sm mt-2">Add team members</p>
          </div>
        </div>
      </div>
    </div>
  )
}

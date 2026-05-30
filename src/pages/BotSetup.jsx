import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { MessageCircle, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function BotSetup() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [botEnabled, setBotEnabled] = useState(false)
  const storeId = localStorage.getItem('storeId')

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const response = await axios.post(
        `/api/store/${storeId}/enable-bot`,
        { whatsAppPhoneNumber: data.whatsAppPhoneNumber },
        { headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` } }
      )

      if (response.data.success) {
        setBotEnabled(true)
        toast.success('Bot setup successfully!')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to setup bot')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center gap-4 mb-8">
            <MessageCircle className="text-green-600" size={40} />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                WhatsApp Bot Setup
              </h1>
              <p className="text-gray-600">
                Configure your WhatsApp bot to start managing your store
              </p>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-8 mb-12">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  1
                </div>
                <div className="w-1 h-12 bg-gray-300 mt-2"></div>
              </div>
              <div className="pb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Get Twilio Account
                </h3>
                <p className="text-gray-600 mb-4">
                  Sign up for a free Twilio account at twilio.com and get a WhatsApp sandbox number
                </p>
                <a
                  href="https://www.twilio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-bold hover:underline"
                >
                  Go to Twilio →
                </a>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  2
                </div>
                <div className="w-1 h-12 bg-gray-300 mt-2"></div>
              </div>
              <div className="pb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Configure Webhook
                </h3>
                <p className="text-gray-600 mb-4">
                  In your Twilio WhatsApp sandbox settings, set the webhook URL to:
                </p>
                <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm break-all">
                  https://api.yourdomain.com/api/whatsapp/webhook
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Enter WhatsApp Number
                </h3>
                <p className="text-gray-600 mb-4">
                  Fill in your WhatsApp sandbox number below and enable the bot
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          {!botEnabled ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="form-label">
                  Twilio WhatsApp Phone Number
                </label>
                <input
                  type="tel"
                  {...register('whatsAppPhoneNumber', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\+?1?\d{9,15}$/,
                      message: 'Invalid phone number format'
                    }
                  })}
                  className="form-input"
                  placeholder="whatsapp:+14155552671"
                />
                {errors.whatsAppPhoneNumber && (
                  <span className="error-text">
                    {errors.whatsAppPhoneNumber.message}
                  </span>
                )}
                <p className="text-gray-600 text-sm mt-2">
                  Get this from your Twilio WhatsApp sandbox settings
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary"
              >
                {loading ? 'Setting up...' : 'Enable WhatsApp Bot'}
              </button>
            </form>
          ) : (
            <div className="bg-green-50 border-2 border-green-600 rounded-lg p-8 text-center">
              <CheckCircle className="mx-auto text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-green-800 mb-2">
                Bot Successfully Setup!
              </h3>
              <p className="text-green-700 mb-6">
                Your WhatsApp bot is now active and ready to use
              </p>
              <div className="bg-white p-4 rounded-lg mb-6">
                <p className="text-gray-600 text-sm mb-2">Your bot is available at:</p>
                <p className="font-mono font-bold text-gray-800">
                  WhatsApp Bot Ready
                </p>
              </div>
              <a href="/dashboard" className="btn-primary inline-block">
                Back to Dashboard
              </a>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-12 bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <div className="flex gap-4">
              <AlertCircle className="text-blue-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Need Help?</h4>
                <p className="text-blue-800 mb-3">
                  Check our documentation for detailed setup instructions and bot commands
                </p>
                <a href="#" className="text-blue-600 font-bold hover:underline">
                  View Documentation →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

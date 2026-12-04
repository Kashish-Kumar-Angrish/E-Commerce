

import { useContext, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { shopContext } from '../context/Shopcontext'

const Verify = () => {
  const { backendUrl, token, setCartItems } = useContext(shopContext)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [verification, setVerification] = useState({
    status: 'loading',
    message: 'Verifying your payment...'
  })

  useEffect(() => {
    let isCurrent = true
    let redirectTimer

    const verifyPayment = async () => {
      const success = searchParams.get('success')
      const orderId = searchParams.get('orderId')

      if (!orderId || !['true', 'false'].includes(success)) {
        setVerification({
          status: 'failed',
          message: 'The payment confirmation link is invalid.'
        })
        return
      }

      try {
        const response = await axios.post(
          `${backendUrl}/api/order/verifyStripe`,
          { success, orderId },
          { headers: { token } }
        )

        if (!isCurrent) return

        if (!response.data.success) {
          setVerification({
            status: 'failed',
            message: response.data.message || 'Payment was not completed.'
          })
          return
        }

        setCartItems({})
        setVerification({
          status: 'success',
          message: 'Payment confirmed. Redirecting to your orders...'
        })
        redirectTimer = window.setTimeout(() => {
          navigate('/orders', { replace: true })
        }, 1500)
      } catch (error) {
        if (!isCurrent) return
        setVerification({
          status: 'failed',
          message: error.response?.data?.message || error.message || 'Unable to verify payment.'
        })
      }
    }

    verifyPayment()

    return () => {
      isCurrent = false
      window.clearTimeout(redirectTimer)
    }
  }, [backendUrl, navigate, searchParams, setCartItems, token])

  return (
    <main className='min-h-[40vh] flex flex-col items-center justify-center gap-4 text-center'>
      <h1 className='text-2xl font-medium'>
        {verification.status === 'loading' ? 'Verifying payment' : verification.status === 'success' ? 'Payment successful' : 'Payment not completed'}
      </h1>
      <p className='text-gray-600'>{verification.message}</p>
      {verification.status === 'failed' && (
        <button
          type='button'
          onClick={() => navigate('/cart')}
          className='bg-black px-6 py-3 text-sm text-white'
        >
          Return to cart
        </button>
      )}
    </main>
  )
}

export default Verify
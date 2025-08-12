'use client'

import { useState, FormEvent } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'

interface WaitlistSignupProps {
  isDarkMode: boolean
}

export default function WaitlistSignup({ isDarkMode }: WaitlistSignupProps) {
  const [email, setEmail] = useState<string>('')
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      await addDoc(collection(db, 'Waitlist'), {
        email,
        createdAt: serverTimestamp()
      })

      setIsSubmitted(true)
      setEmail('')
      setTimeout(() => setIsSubmitted(false), 3000)

    } catch (error) {
      console.error('Error adding email to waitlist:', error)
    }
    
  }

  return (
    <section className={`py-20 px-6 ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`} id="waitlist">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-primary">Join the Waitlist</h2>
        <p className={`text-xl mb-8 max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Be among the first to experience the Dating Room when we launch. 
          Get early access and exclusive updates about our upcoming features.
        </p>
        <div className="max-w-md mx-auto">
          {isSubmitted ? (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-full">
              Thanks! You've been added to the waitlist. We'll notify you when we launch!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full focus:border-primary focus:outline-none text-lg"
                required
              />
              <button 
                type="submit" 
                className="gradient-bg hover:shadow-2xl transition-all duration-300 text-white font-bold px-8 py-4 rounded-full shadow-lg transform hover:scale-105 whitespace-nowrap"
              >
                Join Waitlist
              </button>
            </form>
          )}
          <p className={`text-sm mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>We'll never spam you. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  )
}

"use client"
import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '../layout/navbar';
import InputField from '../global/input-field';
import Button from '../global/button';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'student' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }

    if (isRegister && !form.name) {
      setError('Name is required for registration.');
      return;
    }
    
    setIsLoading(true);
    
    if (isRegister) {
      // Registration flow
      try {
        console.log('Sending registration data:', form);
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          setError(data.error || 'Registration failed');
          return;
        }
        
        setSuccess(data.message || 'Registration successful! Logging you in...');
        console.log('✅ Registration successful:', data.message);
        
        // Manual lag to show redirecting message
        await new Promise((res) => setTimeout(res, 2000));
        
        // Automatically sign in the user after registration
        const signInResponse = await signIn('credentials', {
          redirect: false,
          email: form.email,
          password: form.password,
        });
        
        if (signInResponse?.ok) {
          console.log('🔄 Auto-login successful, redirecting to dashboard...');
          if (form.role === 'admin') {
            router.push('/admin_dashboard');
          } else {
            router.push('/student_dashboard');
          }
        } else {
          setError('Registration succeeded, but automatic login failed. Please sign in manually.');
        }
      } catch (error) {
        setError('Registration failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      // Login flow
      const result = await signIn('credentials', {
        redirect: false,
        email: form.email,
        password: form.password,
      });
      
      if (result?.ok) {
        router.push('/dashboard');
      } else {
        setError('Invalid credentials');
      }
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto mt-16 bg-white">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md">
          <h2 className="text-2xl text-black font-bold mb-6 text-center">
            {isRegister ? 'Sign Up' : 'Sign In'}
          </h2>
          
          {error && (
            <div className="mb-4 text-red-600 text-center text-sm" role="alert">
              {error}
            </div>
          )}
          
          {success && (
            <div className="mb-4 text-green-600 text-center text-sm" role="alert">
              {success}
            </div>
          )}
          
          {isRegister && (
            <InputField
              label="Name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          )}
          
          <InputField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
          
          {isRegister && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}
          
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (isRegister ? 'Registering...' : 'Signing in...') : (isRegister ? 'Sign Up' : 'Sign In')}
          </Button>
          
          <div className="mt-4 text-center text-sm text-gray-600">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              {isRegister ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default LoginPage;
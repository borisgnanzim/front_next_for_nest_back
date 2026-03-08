"use client";
import SignInAndSignUpForm from '@/components/SignInAndSignUpForm';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from "next/navigation";
import React, { useEffect } from 'react'

export default function Home() {
  const { token } = useAuthStore();
  const router = useRouter();

  useEffect(()=> {
    if (token) {
      // remove the token from localStorage and redirect to login page
      router.push('/dashboard');
    }
  },[token, router]);

  if(token) {
    //return <div>Redirecting...</div>
    return ;
  }

  return (
      <SignInAndSignUpForm />
  )
}

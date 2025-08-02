"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import ProductList from '../components/ProductList';

export default function hone() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {

    const token = localStorage.getItem('email');

    if (!token) {
      
      router.replace('/Login_Page');
    } else {
      setAuthorized(true); 
    }
  }, [router]);

  


  return (

    <>
       <Navbar />
      <ProductList />
    <Footer />
    </>
  );
}
import React, { useState } from 'react';
import { assets, plans } from '../assets/assets';
import { useUser, useAuth } from '@clerk/clerk-react';

const BuyCredit = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL.replace(/\/$/, "");
  const { isSignedIn, user } = useUser();
  const { getToken } = useAuth();

  const handlePurchaseClick = (plan) => {
    setSelectedPlan(plan);
  };

  const closeModal = () => setSelectedPlan(null);

  const payWithSSLCommerz = async () => {
    if (!isSignedIn) {
      alert("Please sign in first");
      return;
    }

    const token = await getToken();
    const plan = selectedPlan;
    try {
      const res = await fetch(`${backendUrl}/api/payment/init`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          
        },
        body: JSON.stringify({
          planId: plan.id,
          amount: plan.price,         
          credits: plan.credits,
          name: user?.firstName || "Customer",
          email: user?.primaryEmailAddress?.emailAddress || "customer@example.com",
          phone: "01700000000",
          address: "Dhaka",
          
          clerkId: user?.id
        }),
      });

      const data = await res.json();
      if (data.success && data.url) {
        window.location.href = data.url; 
      } else {
        alert(data.message || "Failed to start payment");
      }
    } catch (err) {
      console.error(err);
      alert("Payment init error");
    }
  };

  return (
    <div className='min-h-[80vh] text-center pt-14 mb-10'>
      <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
      <h1 className='text-center text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold bg-gradient-to-r from-gray-900 to-gray-400 bg-clip-text text-transparent'>Choose the plan that’s right for you</h1>

      <div className='flex flex-wrap justify-center gap-6 text-left mt-8'>
        {plans.map((item, index) => (
          <div key={index} className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 hover:scale-105 transition-all duration-500'>
            <img width={40} src={assets.logo_icon} alt="" />
            <p className='mt-3 font-semibold'>{item.id}</p>
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'>
              <span className='text-3xl font-medium'>৳{item.price}</span> / {item.credits} credits
            </p>
            <button
              onClick={() => handlePurchaseClick(item)}
              className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52'
            >
              Purchase
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPlan && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white p-6 rounded-lg w-96 text-center shadow-lg relative'>
            <h2 className='text-xl font-semibold mb-4'>Purchase {selectedPlan.id}</h2>
            <p className='mb-4'>Price: ৳{selectedPlan.price} for {selectedPlan.credits} credits</p>

            <div className='flex flex-col gap-3'>
              <button onClick={payWithSSLCommerz} className='bg-blue-600 text-white py-2 rounded-md'>
                Pay with SSLCommerz
              </button>
            </div>

            <button onClick={closeModal} className='absolute top-2 right-2 text-gray-500 hover:text-gray-800'>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyCredit;

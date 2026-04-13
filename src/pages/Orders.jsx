import React from 'react';
import { useOrders } from '../hooks/useOrders';
import { LoadingSkeleton, ErrorMessage, EmptyState } from '../components/states';
import OrderCard from '../components/OrderCard';

const Orders = () => {
  const { data: orders, isLoading, error } = useOrders();

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
            Export Report
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <LoadingSkeleton count={4} type="card" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
            Export Report
          </button>
        </div>
        <ErrorMessage 
          message="We couldn't load your orders. Check your internet connection and try again." 
          onRetry={refetch} 
        />
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
            Export Report
          </button>
        </div>
        <EmptyState
          title="No orders yet"
          message="Your first order will appear here once placed."
          actionLabel="Browse Products"
          onAction={() => alert('Navigate to products page')}
        />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {orders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );

};

export default Orders;

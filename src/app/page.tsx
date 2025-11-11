'use client';

import React, { useState, useMemo } from 'react';
import Header from '@/components/Header';
import OrdersTable from '@/components/OrdersTable';
import { FiSearch, FiUserPlus, FiDownload, FiXCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import FilterTag from '@/components/ui/FilterTag';
import { allMockOrders } from '@/lib/mockdData';
import { filterOrders } from '@/lib/orderUtils';

export default function OpenOrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({
    user: 'Lalit',
    ticker1: 'RELIANCE',
    ticker2: 'ASIANPAINT',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const handleRemoveFilter = (key: string) => {
    setActiveFilters((prev) => {
      const newState = { ...prev };
      delete newState[key];
      return newState;
    });
    setCurrentPage(1);
  };

  const filteredOrders = useMemo(() => {
    return filterOrders(allMockOrders, searchTerm, activeFilters);
  }, [searchTerm, activeFilters]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage, itemsPerPage]);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };
  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className='flex flex-col min-h-screen bg-gray-50'>
      <Header />
      <main className='flex-grow container mx-auto px-4 py-6'>
        <div className='pt-3'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3'>
            <h1 className='text-xl font-semibold text-gray-800'>Open Orders</h1>
            <Button
              variant='default'
              size='sm'
              onClick={() => {}}
              className='bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold whitespace-nowrap cursor-pointer'
            >
              <FiDownload className='mr-1.5 h-4 w-4' /> Download
            </Button>
          </div>
          <div className='rounded-lg shadow-sm bg-white'>
            <div className='flex flex-wrap items-center justify-between gap-3 mb-2 p-3 '>
              <div className='flex flex-wrap items-center gap-3 flex-grow'>
                <div className='flex items-center border border-gray-300 cursor-pointer rounded-md bg-white h-9 text-sm focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500'>
                  <span className='px-3 text-gray-700'>AAA002</span>
                  <button className=' text-gray-900 bg-gray-100 hover:text-gray-700 h-full flex items-center px-2'>
                    <FiUserPlus size={16} />
                  </button>
                </div>

                {activeFilters.user && (
                  <FilterTag
                    label={activeFilters.user}
                    onRemove={() => handleRemoveFilter('user')}
                  />
                )}

                <div className='relative flex-grow min-w-[200px] sm:min-w-[300px] lg:flex-grow-0 lg:w-80'>
                  <FiSearch
                    className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
                    size={18}
                  />
                  <input
                    type='text'
                    placeholder='Search for a stock, future, option or index'
                    className='w-full pl-10 pr-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 h-9 placeholder-gray-400'
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>

                {Object.entries(activeFilters).map(([key, value]) => {
                  if (key.startsWith('ticker')) {
                    return (
                      <FilterTag
                        key={key}
                        label={value}
                        onRemove={() => handleRemoveFilter(key)}
                      />
                    );
                  }
                  return null;
                })}
              </div>

              <div className='flex items-center gap-3 flex-shrink-0'>
                <Button
                  variant='destructive'
                  size='sm'
                  onClick={() => {}}
                  className='whitespace-nowrap font-bold cursor-pointer'
                >
                  <FiXCircle className='mr-1.5 h-4 w-4' /> Cancel all
                </Button>
              </div>
            </div>
            <OrdersTable orders={paginatedOrders} />
            <div className='mt-4 flex items-center justify-end gap-2 text-sm'>
              <Button
                size='sm'
                variant='outline'
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className='px-3 py-1 cursor-pointer bg-white border-gray-300 text-gray-900 hover:bg-gray-50 disabled:opacity-70 font-bold'
              >
                Previous
              </Button>
              <span className='text-gray-900 font-bold px-2'>
                Page {currentPage}
              </span>
              <Button
                size='sm'
                variant='outline'
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                className='px-3 py-1 bg-white cursor-pointer border-gray-300 text-gray-900 hover:bg-gray-50 disabled:opacity-70 font-bold'
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import React from 'react';
import SignoriaLogo from './icons/SignoriaLogo';

const Header: React.FC = () => {
  return (
    <header className='bg-white py-3 border-b border-gray-200'>
      <div className='container mx-auto px-4 flex flex-wrap items-center justify-between gap-4'>
        <div className='flex items-center gap-4 sm:gap-6 overflow-x-auto pb-2 sm:pb-0'>
          <div className='flex items-center gap-2 flex-shrink-0'>
            <SignoriaLogo className='text-yellow-600' />
            <div>
              <div className='text-xs font-medium text-gray-600'>SIGNORIA</div>
              <div className='text-sm font-semibold text-gray-800'>0.00</div>
            </div>
          </div>
          <div className='flex-shrink-0'>
            <div className='text-xs font-medium text-gray-600'>NIFTY BANK</div>
            <div className='text-sm font-semibold text-green-600'>
              52,323.30
            </div>
          </div>
          <div className='flex-shrink-0'>
            <div className='text-xs font-medium text-gray-600'>
              NIFTY FIN SERVICE
            </div>
            <div className='text-sm font-semibold text-green-600'>
              25,255.75
            </div>
          </div>
          <div className='flex-shrink-0'>
            <div className='text-xs font-medium text-gray-600'>RELCHEMQ</div>
            <div className='text-sm font-semibold text-green-600'>162.73</div>
          </div>
        </div>

        <div className='flex items-center gap-4 sm:gap-6'>
          <nav className='hidden md:flex items-center gap-4 sm:gap-6 text-sm font-medium text-gray-600'>
            <a href='#' className='hover:text-gray-900 font-bold'>
              MARKETWATCH
            </a>
            <a href='#' className='hover:text-gray-900 font-bold'>
              EXCHANGE FILES
            </a>
            <a
              href='#'
              className='flex items-center gap-1 hover:text-gray-900 font-bold'
            >
              PORTFOLIO
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M19 9l-7 7-7-7'
                />
              </svg>
            </a>
            <a
              href='#'
              className='flex items-center gap-1 hover:text-gray-900 font-bold'
            >
              FUNDS
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M19 9l-7 7-7-7'
                />
              </svg>
            </a>
          </nav>
          <div className='flex-shrink-0 cursor-pointer bg-gray-200 text-gray-700 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-sm'>
            LK
          </div>
          <button className='md:hidden text-gray-600 hover:text-gray-900'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-6 w-6'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M4 6h16M4 12h16m-7 6h7'
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

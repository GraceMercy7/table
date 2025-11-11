import React from 'react';

const SignoriaLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      width='30'
      height='30'
      viewBox='0 0 30 30'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path d='M10 25V5H12.5V25H10Z' fill='#D4AF37' />
      <path d='M15 25V10H17.5V25H15Z' fill='#D4AF37' />
      <path d='M20 25V15H22.5V25H20Z' fill='#D4AF37' />
      <path d='M5 25V10H7.5V25H5Z' fill='#D4AF37' />
    </svg>
  );
};

export default SignoriaLogo;

import React from 'react';

interface ButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className = '', children, type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 ${className}`}
    >
      {children || label}
    </button>
  );
};

export default Button;

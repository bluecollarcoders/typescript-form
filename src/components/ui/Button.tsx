import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = ( { isLoading, disabled, children, ...props}: ButtonProps) => {
    return (
        <button 
        {...props}
        disabled={isLoading || disabled}
        className={`flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-md ${isLoading ? 'opacity-50' : ''}`}
        >
            {isLoading ? 'Loading...' : children}
        </button>
    );
}

import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'warning';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'font-bold rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transform active:scale-[0.97]';

  const variantStyles = {
    primary: 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-1 focus-visible:ring-indigo-500 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none',
    secondary: 'bg-red-600 text-white shadow-md hover:bg-red-700 hover:shadow-lg hover:-translate-y-1 focus-visible:ring-red-500 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none',
    warning: 'bg-yellow-400 text-slate-800 shadow-md hover:bg-yellow-500 hover:shadow-lg hover:-translate-y-1 focus-visible:ring-yellow-300 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-200/70 focus-visible:ring-indigo-400 disabled:text-slate-400 disabled:bg-transparent disabled:cursor-not-allowed',
  };

  const sizeStyles = {
    sm: 'py-2 px-3 text-sm',
    md: 'py-2 px-5 text-base',
    lg: 'py-3 px-6 text-lg',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
};

export default Button;
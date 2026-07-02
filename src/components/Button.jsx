import React from 'react';

const Button = ({
  children,
  onClick,
  href,
  variant = 'primary',
  target,
  rel,
  download,
  type = 'button',
  className = '',
  ...props
}) => {
  const btnClass = `btn ${variant === 'primary' ? 'primary-btn' : 'secondary-btn'} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={btnClass}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={btnClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

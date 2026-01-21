import React from 'react';
import './Card.css';

const Card = ({ 
  children, 
  className = '',
  glass = false,
  hover = false,
  onClick
}) => {
  const classes = [
    'card',
    glass ? 'card-glass' : '',
    hover ? 'card-hover' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;

import React from 'react';
import clsx from 'clsx';
import styles from './Card.module.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, noPadding, children, ...props }) => {
  return (
    <div
      className={clsx(styles.card, noPadding && styles.noPadding, className)}
      {...props}
    >
      {children}
    </div>
  );
};

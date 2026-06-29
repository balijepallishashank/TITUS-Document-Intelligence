import React from 'react';
import clsx from 'clsx';
import styles from './Skeleton.module.css';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'text',
  width,
  height,
  style,
  ...props
}) => {
  const customStyles = {
    width,
    height,
    ...style
  };

  return (
    <div
      className={clsx(styles.skeleton, styles[variant], className)}
      style={customStyles}
      {...props}
    />
  );
};

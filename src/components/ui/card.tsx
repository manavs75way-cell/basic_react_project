import React from 'react';

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

export const Card: React.FC<CardProps> = ({ className = '', children }) => (
  <div
    className={`rounded-[2.5rem] overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.12)] ${className}`}
  >
    {children}
  </div>
);

type StatCardProps = {
  value: string;
  title: string;
  description?: string;
  className?: string;
  valueClassName?: string;
};

export const StatCard: React.FC<StatCardProps> = ({
  value,
  title,
  description,
  className = '',
  valueClassName = 'text-4xl font-medium',
}) => (
  <Card className={`p-8 ${className}`}>
    <div className={valueClassName}>{value}</div>
    <div>
      <h4 className="font-bold mb-2">{title}</h4>
      {description && (
        <p className="text-xs text-gray-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  </Card>
);

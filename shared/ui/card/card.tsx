import { cn } from 'shared/lib/utils';
import { ReactNode } from 'react';

export interface CardProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export const Card = ({ children, className, onClick }: CardProps) => {
    return (
        <div
            className={cn(
                'rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md',
                onClick && 'cursor-pointer hover:border-gray-300',
                className
            )}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

export interface CardHeaderProps {
    children: ReactNode;
    className?: string;
}

export const CardHeader = ({ children, className }: CardHeaderProps) => {
    return (
        <div className={cn('mb-4 space-y-1.5', className)}>
            {children}
        </div>
    );
};

export interface CardTitleProps {
    children: ReactNode;
    className?: string;
}

export const CardTitle = ({ children, className }: CardTitleProps) => {
    return (
        <h3 className={cn('text-2xl font-semibold leading-none tracking-tight', className)}>
            {children}
        </h3>
    );
};

export interface CardContentProps {
    children: ReactNode;
    className?: string;
}

export const CardContent = ({ children, className }: CardContentProps) => {
    return <div className={cn('pt-0', className)}>{children}</div>;
};
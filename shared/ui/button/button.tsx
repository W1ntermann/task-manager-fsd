import {cn} from "@/shared/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'rounded-lg font-medium transition-colors',
                    variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
                    variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',
                    variant === 'ghost' && 'bg-transparent hover:bg-gray-100',
                    size === 'sm' && 'px-3 py-1.5 text-sm',
                    size === 'md' && 'px-4 py-2',
                    size === 'lg' && 'px-6 py-3 text-lg',
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
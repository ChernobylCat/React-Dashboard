/**
 * Input Component
 * Reusable input with validation states
 */

import { memo, forwardRef, type InputHTMLAttributes } from 'react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
}

export const Input = memo(
    forwardRef<HTMLInputElement, InputProps>(function Input(
        { label, error, hint, className = '', id, ...props },
        ref
    ) {
        const inputId = id || `input-${Math.random().toString(36).substring(7)}`;

        return (
            <div className={`input-wrapper ${error ? 'input-error' : ''} ${className}`}>
                {label && (
                    <label htmlFor={inputId} className="input-label">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className="input-field"
                    aria-invalid={!!error}
                    aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
                    {...props}
                />
                {error && (
                    <span id={`${inputId}-error`} className="input-error-text" role="alert">
                        {error}
                    </span>
                )}
                {hint && !error && (
                    <span id={`${inputId}-hint`} className="input-hint">
                        {hint}
                    </span>
                )}
            </div>
        );
    })
);

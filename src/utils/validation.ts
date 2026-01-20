/**
 * Utility Functions
 * Input validation and sanitization for security
 */

/**
 * Sanitize user input to prevent XSS attacks
 * Removes potentially dangerous HTML/script content
 */
export function sanitizeInput(input: string): string {
    return input
        .replace(/[<>]/g, '') // Remove angle brackets
        .replace(/javascript:/gi, '') // Remove javascript: protocol
        .replace(/on\w+=/gi, '') // Remove event handlers
        .trim();
}

/**
 * Validate todo title
 * Returns error message if invalid, null if valid
 */
export function validateTodoTitle(title: string): string | null {
    const sanitized = sanitizeInput(title);

    if (!sanitized) {
        return 'Title is required';
    }

    if (sanitized.length < 1) {
        return 'Title must be at least 1 character';
    }

    if (sanitized.length > 500) {
        return 'Title must be less than 500 characters';
    }

    return null;
}

/**
 * Generate a unique ID for todos
 * Uses crypto API for better randomness
 */
export function generateId(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    // Fallback for older browsers
    return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout>;

    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

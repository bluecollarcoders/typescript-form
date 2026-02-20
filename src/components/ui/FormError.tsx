import React from "react";

interface FormErrorProps {
    message?: string;
}

export const FormError = ({ message }: FormErrorProps) => {
    if (!message) return null;

    return (
        <span className="text-red-500 text-xs mt-1">{message}  </span>
    );
}

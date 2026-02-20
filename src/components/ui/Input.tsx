import React from "react";
import { FormError } from "./FormError";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const Input = ({ label, error, ...props }: InputProps) => {
    return (
        <div className="flex flex-col space-y-1 mb-4">
            <label htmlFor={props.id} className="font-medium text-sm">{label}</label>
            <input
                {...props}
            />
            <FormError message={error} />
        </div>
    );
}         

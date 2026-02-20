import React from "react";
import { FormError } from "./FormError";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: { value: string; label: string }[];
    error?: string;
}

export const Select = ({ label, options, error, ...props }: SelectProps) => {
    return (
        <div className="flex flex-col space-y-1 mb-4">
            <label htmlFor={props.id} className="font-medium text-sm">{label}</label>
            <select
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <FormError message={error} />
        </div>
    );
}

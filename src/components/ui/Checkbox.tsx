import React from "react";
import { FormError } from "./FormError";

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'checked'> {
    label: string;
    error?: string;
    checked: boolean;   
}

export const Checkbox = ({ label, error, checked, ...props }: CheckboxProps) => {
    return (
        <div className="flex items-center space-x-2 mb-4">
            <label htmlFor={props.id} className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    checked={checked}
                    className="mr-2"
                    {...props}
                />
                <span className="font-medium text-sm">{label}</span>
            </label>
            <FormError message={error} />
        </div>
    );
}

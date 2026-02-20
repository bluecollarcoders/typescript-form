import { FormField } from "./types";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Checkbox } from "../ui/Checkbox";
import type { ChangeEvent } from "react";

interface FieldProps {
    field: FormField;
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
    value: string;
    error?: string;
}

export default function Field({ field, onChange, onBlur, value, error }: FieldProps) {
                    switch (field.componentType) {
                    case 'text':
                        return (
                            <Input
                                label={field.label}
                                id={field.name}
                                name={field.name}
                                placeholder={field.placeholder}
                                required={field.required}
                                onChange={onChange}
                                onBlur={onBlur}
                                value={value}
                                error={error}
                            />
                        );
                    case 'date':
                        return (
                            <Input
                                label={field.label}
                                id={field.name}
                                name={field.name}
                                type="date"
                                required={field.required}
                                onChange={onChange}
                                onBlur={onBlur}
                                value={value}
                                error={error}
                            />
                        );
                    case 'select':
                        return (
                            <Select
                                label={field.label}
                                id={field.name}
                                name={field.name}
                                options={field.options}
                                required={field.required}
                                onChange={onChange}
                                onBlur={onBlur}
                                value={value}
                                error={error}
                            />  
                        );
                    case 'checkbox':
                        return (
                            <Checkbox
                                label={field.label}
                                id={field.name}
                                name={field.name}
                                required={field.required}
                                onChange={onChange}
                                onBlur={onBlur}
                                checked={!!value}
                                error={error}
                            />                                                                                                                                                                                                                                                                                                                                                                  
                        );
                    default:
                        return null;
                }
}

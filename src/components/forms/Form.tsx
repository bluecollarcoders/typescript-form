"use client";
import { FormConfig } from './types';
import Field from './Field';
import React, { useState, SubmitEvent } from 'react';
import { Button } from '../ui/Button';
import validateField from '@/src/lib/validations/validator';

export default function Form({ config }: { config: FormConfig }) {
    const [formData, setFormData] = useState<{[key: string]: any}>({});
    const [errors, setErrors] = useState<{[key: string]: string | undefined}>({});
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const isFormInvalid = Object.values(errors).some(error => error !== undefined);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        const newValue = isCheckbox ? (e.target as HTMLInputElement).checked : value;

        setFormData((prev) => ({ ...prev, [name]: newValue })); 

        // Clear error for te field as soon as the user starts typing
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev }
                delete newErrors[name];
                return newErrors;
            });
        }
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        // Find the configuration for the field that was blurred.
        const fieldConfig = config.fields.find(f=> f.name === name);

        // Is the field required and is it's value empty?
        if (fieldConfig) {

            const error = validateField(fieldConfig, value);
            setErrors(prev => ({ ...prev, [name]: error }));
        } 
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isFormInvalid) {
            return;
        }

        setFormStatus('submitting');
        setErrors({}); // Clear previous errors
        await new Promise(resolve => setTimeout(resolve, 2000));

        if (formData.email === 'test@error.com') {
            setFormStatus('error');
            setErrors({ email: 'This email is already taken' });
    
        } else {
        setFormStatus('success');
        setFormData({});
        setErrors({});

        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-4">
                {formStatus === 'success' ? (<p className="text-green-500">Form submitted successfully!</p>) : 
                formStatus === 'error' && <p className="text-red-500">There was an error submitting the form.</p>}
            </div>
            {config.fields.map((field) => (
                <Field 
                key={field.name} 
                field={field} 
                onChange={handleChange} 
                onBlur={handleBlur}
                value={formData[field.name] || ''}
                error={errors[field.name]}
                />
            ))}
            <Button type='submit' 
            disabled={isFormInvalid}
            isLoading={formStatus === 'submitting'}
            >
                Submit
            </Button>
        </form>
    );
}

import { FormConfig } from '@/src/components/forms/types';

export const contactFormConfig: FormConfig = {
    fields: [
        {
        name: 'name',
        label: 'Name',
        componentType: 'text',
        required: true,
        placeholder: 'Enter your name'
        },
        {
        name: 'email',
        label: 'Email',
        componentType: 'text',
        required: true,
        placeholder: 'Enter your email'
        },
        {
        name: 'date',
        label: 'Date',
        componentType: 'date',
        required: true
        },
        {
        name: 'subject',
        label: 'Subject',
        componentType: 'select',
        required: true,
        options: [
            { value: '', label: 'Select a subject' },
            { value: 'general', label: 'General Inquiry' },
            { value: 'support', label: 'Support' },
            { value: 'feedback', label: 'Feedback' }
        ]
        },
        {
        name: 'checkbox',
        label: 'I agree to the terms and conditions',
        componentType: 'checkbox',
        required: true
        }
    ]
};   

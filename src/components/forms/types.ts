export type FieldType = 'text' | 'select' | 'checkbox';

interface BaseField {
    name: string;
    label: string;
    required?: boolean;
}

interface TextField extends BaseField {
    componentType: 'text';
    placeholder?: string;
}

interface SelectField extends BaseField {
    componentType: 'select';
    options: { value: string; label: string }[];
}

interface CheckboxField extends BaseField {
    componentType: 'checkbox';
}

interface DateField extends BaseField {
    componentType: 'date';
}

// Union type for all field types
export type FormField = TextField | SelectField | CheckboxField | DateField;

export interface FormConfig {
    fields: FormField[];
}

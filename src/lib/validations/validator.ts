import { FormField } from "@/src/components/forms/types";

export default function validateField(field: FormField, value: any): string | undefined {
            // Is the field required and is it's value empty?
        if (field.required && !value) {
            return 'This field is required';
        } else {
            // Clear error if the field is no longer empty(or not required)
            return undefined;
        }
}

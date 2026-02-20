import { z } from 'zod';

export const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  SSN: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, 'Invalid SSN format'),
  dateOfBirth: z.string().pipe(z.coerce.date()),
  email: z.string().email('Invalid email address'),
  message: z.string().min(1, 'Message is required'),
  martitalStatus: z.enum(['Single', 'Married', 'Divorced', 'Separated']),
  grossMonthlyIncome: z.number().positive('Gross monthly income must be a positive number'),
  yearsInProfession: z.number().min(0).max(50, 'Years in profession must be between 0 and 50'),
  bankAccounts: z.array(z.object({
    accountType: z.enum(['Checking', 'Savings']),
    bankName: z.string().min(2, 'Bank name must be at least 2 characters long'),
    accountNumber: z.string().regex(/^\d{10,12}$/, 'Invalid account number format'),
    routingNumber: z.string().regex(/^\d{9}$/, 'Invalid routing number format'),
  })).min(1, 'At least one bank account is required'),
  monthlyDebtPayments: z.array(z.object({
    creditorName: z.string().min(2, 'Creditor name must be at least 2 characters long'),
    monthlyPayment: z.number().positive('Monthly payment must be a positive number'),
  })).optional(),
});

// Export the inferred TypeScript type for the form data
export type FormData = z.infer<typeof formSchema>;

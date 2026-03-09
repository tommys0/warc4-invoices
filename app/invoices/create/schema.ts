import { z } from "zod";

// Schema for creating a new invoice (without auto-generated fields)
export const invoiceSchema = z.object({
  invoice_number: z
    .string()
    .min(1, "Cislo faktury je povinne")
    .regex(/^INV-\d{4}-\d{3,}$/, "Format: INV-RRRR-CCC"),

  client_name: z.string().min(2, "Jmeno musi mit alespon 2 znaky"),

  client_email: z.string().email("Neplatny email"),

  amount: z
    .number({ message: "Zadejte cislo" })
    .positive({ message: "Castka musi byt kladna" }),

  currency: z.enum(["CZK", "EUR", "USD"]),

  status: z.enum(["draft", "sent", "paid", "cancelled"]),

  issue_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format: RRRR-MM-DD"),

  due_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format: RRRR-MM-DD"),

  description: z.string().optional(),
});

export type InvoiceFormData = z.infer<typeof invoiceSchema>;

// For UPDATE - all fields optional
export const updateInvoiceSchema = invoiceSchema.partial();
export type UpdateInvoiceFormData = z.infer<typeof updateInvoiceSchema>;

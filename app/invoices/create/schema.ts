// Nainstalujte: npm install zod @hookform/resolvers
import { int, z } from "zod";

// Vytvorte schema, ktere odpovida pozadavkum API
const invoiceSchema = z.object({
  id: int,

  invoice_number: z
    .string()
    .min(1, "Cislo faktury je povinne")
    .regex(/^INV-\d{4}-\d{3,}$/, "Format: INV-RRRR-CCC"),

  client_name: z.string().min(2, "Jmeno musi mit alespon 2 znaky"),

  client_email: z.string().email("Neplatny email"),

  amount: z
    .number({ invalid_type_error: "Zadejte cislo" })
    .positive("Castka musi byt kladna"),

  currency: z.literal(["CZK", "EUR", "USD"]),

  status: z.literal(["DRAFT", "SENT", "PAID", "CANCELLED"]),

  // ... doplnte dalsi pole dle datoveho modelu
});

// Tip: Pro UPDATE formular pouzijte .partial()
// const updateSchema = invoiceSchema.partial()

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { invoiceSchema } from "./schema";

// Pouzijte vase schema z predchoziho kroku
type InvoiceForm = z.infer<typeof invoiceSchema>;

export default function CreateInvoiceForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceForm>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      currency: "CZK",
      status: "draft",
    },
  });

  const onSubmit = async (data: InvoiceForm) => {
    // Tip: fetch POST na /api/invoices
    // Nezapomente na Content-Type header
    // Osetrte chybove odpovedi ze serveru
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Priklad pole s chybovou hlaskou */}
      <div>
        <label>Cislo faktury</label>
        <input {...register("invoice_number")} />
        {errors.invoice_number && <span>{errors.invoice_number.message}</span>}
      </div>

      {/* Tip: Pro pole "amount" pouzijte valueAsNumber */}
      <input type="number" {...register("amount", { valueAsNumber: true })} />

      {/* ... doplnte dalsi pole */}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Odesilam..." : "Vytvorit fakturu"}
      </button>
    </form>
  );
}

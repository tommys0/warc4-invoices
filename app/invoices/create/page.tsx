"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { invoiceSchema, type InvoiceFormData } from "./schema";

const API_URL = "https://v0-api-for-students.vercel.app/api";

async function createInvoice(data: InvoiceFormData) {
  const response = await fetch(`${API_URL}/invoices`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Chyba pri vytvareni faktury");
  }

  return response.json();
}

export default function CreateInvoicePage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      currency: "CZK",
      status: "draft",
    },
  });

  const mutation = useMutation({
    mutationFn: createInvoice,
    onSuccess: () => {
      router.push("/invoices");
    },
  });

  const onSubmit = (data: InvoiceFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Vytvorit fakturu</h1>

      {mutation.error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {mutation.error.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Cislo faktury</label>
          <input
            {...register("invoice_number")}
            placeholder="INV-2024-001"
            className="w-full border rounded px-3 py-2"
          />
          {errors.invoice_number && (
            <span className="text-red-500 text-sm">{errors.invoice_number.message}</span>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Jmeno klienta</label>
          <input
            {...register("client_name")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.client_name && (
            <span className="text-red-500 text-sm">{errors.client_name.message}</span>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email klienta</label>
          <input
            {...register("client_email")}
            type="email"
            className="w-full border rounded px-3 py-2"
          />
          {errors.client_email && (
            <span className="text-red-500 text-sm">{errors.client_email.message}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Castka</label>
            <input
              {...register("amount", { valueAsNumber: true })}
              type="number"
              step="0.01"
              className="w-full border rounded px-3 py-2"
            />
            {errors.amount && (
              <span className="text-red-500 text-sm">{errors.amount.message}</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Mena</label>
            <select {...register("currency")} className="w-full border rounded px-3 py-2">
              <option value="CZK">CZK</option>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
            {errors.currency && (
              <span className="text-red-500 text-sm">{errors.currency.message}</span>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select {...register("status")} className="w-full border rounded px-3 py-2">
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="paid">Paid</option>
            <option value="cancelled">Cancelled</option>
          </select>
          {errors.status && (
            <span className="text-red-500 text-sm">{errors.status.message}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Datum vystaveni</label>
            <input
              {...register("issue_date")}
              type="date"
              className="w-full border rounded px-3 py-2"
            />
            {errors.issue_date && (
              <span className="text-red-500 text-sm">{errors.issue_date.message}</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Datum splatnosti</label>
            <input
              {...register("due_date")}
              type="date"
              className="w-full border rounded px-3 py-2"
            />
            {errors.due_date && (
              <span className="text-red-500 text-sm">{errors.due_date.message}</span>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Popis (nepovinny)</label>
          <textarea
            {...register("description")}
            rows={3}
            className="w-full border rounded px-3 py-2"
          />
          {errors.description && (
            <span className="text-red-500 text-sm">{errors.description.message}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {mutation.isPending ? "Odesilam..." : "Vytvorit fakturu"}
        </button>
      </form>
    </div>
  );
}

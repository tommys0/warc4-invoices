"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const API_BASE = "https://v0-api-for-students.vercel.app";

export default function InvoicesPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["invoices"],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/api/invoices`);
      return await response.json();
    },
  });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const reponse = await fetch(`${API_BASE}/api/invoices/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });

  const handleDelete = (e, id) => {
    if (!confirm("Chces smazat?")) return;
    deleteMutation.mutate(id);
  };

  console.log(data);

  return (
    <div>
      <div className="w-full flex py-5 justify-center border-b-[1px] border-gray-200">
        <h1 className="font-bold text-2xl">Existující faktury</h1>
      </div>

      <div className="mt-10">
        {isLoading ? (
          <p>Loading invoices.</p>
        ) : error ? (
          <p>Error loading invoices.</p>
        ) : (
          data?.data?.map((invoice) => (
            <Link
              key={invoice.id}
              className="p-3 mb-3 border-[1px] border-gray-300 mx-5 rounded-3xl flex justify-between"
              href={`/invoices/${invoice.id}`}
            >
              <div className="ml-3">
                <div>{invoice.client_name}</div>
                <div className="text-sm text-gray-500">{invoice.status}</div>
              </div>
              <div className="mr-3">{invoice.amount} Kč</div>
              <Button onClick={(e) => handleDelete(e, invoice.id)}>
                Smazat
              </Button>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

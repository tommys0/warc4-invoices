"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

const API_BASE = "https://v0-api-for-students.vercel.app";

export default function InvoiceDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["invoices", id],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/api/invoices/${id}`);
      return await response.json();
    },
  });

  console.log(data);

  return (
    <div>
      <div className="w-full flex py-5 justify-center border-b-[1px] border-gray-200">
        <h1 className="font-bold text-2xl">
          Existující faktura - {data?.data?.invoice_number}
        </h1>
      </div>

      <div className="mt-10">
        {isLoading ? (
          <p>Loading invoices.</p>
        ) : error ? (
          <p>Error loading invoices.</p>
        ) : (
          <div
            key={data?.data?.id}
            className="p-3 mb-3 border-[1px] border-gray-300 mx-5 rounded-3xl flex justify-between"
          >
            <p>{data?.data?.invoice_number}</p>
            <p>{data?.data?.client_name}</p>
            <p>{data?.data?.client_email}</p>
            <p>{data?.data?.amount}</p>
            <p>{data?.data?.currency}</p>
            <p>{data?.data?.status}</p>
            <p>{data?.data?.issue_date}</p>
            <p>{data?.data?.due_date}</p>
          </div>
        )}
      </div>
    </div>
  );
}

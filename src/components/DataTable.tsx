"use client";

import { useState } from "react";
import { StatusLabel } from "./StatusLabel";
import { cn } from "@/lib/utils";

export interface Rover {
  id: string;
  name: string;
  model: string;
  status: "Available" | "In Mission" | "Maintenance";
  location: string;
  pricePerDay: number;
}

interface DataTableProps {
  data: Rover[];
  onRentClick?: (rover: Rover) => void;
}

const ITEMS_PER_PAGE = 5;

export function DataTable({ data, onRentClick }: DataTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, endIndex);

  const getStatusType = (status: Rover["status"]) => {
    switch (status) {
      case "Available":
        return "success";
      case "In Mission":
        return "info";
      case "Maintenance":
        return "warning";
      default:
        return "info";
    }
  };

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-secondary font-bold text-sm text-foreground">
                Rover Name
              </th>
              <th className="text-left py-3 px-4 font-secondary font-bold text-sm text-foreground">
                Model
              </th>
              <th className="text-left py-3 px-4 font-secondary font-bold text-sm text-foreground">
                Status
              </th>
              <th className="text-left py-3 px-4 font-secondary font-bold text-sm text-foreground">
                Location
              </th>
              <th className="text-left py-3 px-4 font-secondary font-bold text-sm text-foreground">
                Price/Day
              </th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((rover) => (
              <tr
                key={rover.id}
                className="border-b border-border hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => onRentClick?.(rover)}
              >
                <td className="py-3 px-4 font-secondary text-sm text-foreground">
                  {rover.name}
                </td>
                <td className="py-3 px-4 font-secondary text-sm text-foreground">
                  {rover.model}
                </td>
                <td className="py-3 px-4">
                  <StatusLabel status={getStatusType(rover.status)}>
                    {rover.status}
                  </StatusLabel>
                </td>
                <td className="py-3 px-4 font-secondary text-sm text-foreground">
                  {rover.location}
                </td>
                <td className="py-3 px-4 font-primary font-bold text-sm text-primary">
                  {formatPrice(rover.pricePerDay)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between py-4 px-4 border-t border-border">
        <span className="text-sm font-secondary text-muted-foreground">
          Showing {startIndex + 1}-{Math.min(endIndex, data.length)} of {data.length} results
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={cn(
              "px-4 py-2 text-sm font-secondary rounded-lg border border-border transition-colors",
              currentPage === 1
                ? "text-muted-foreground cursor-not-allowed"
                : "text-foreground hover:bg-muted"
            )}
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={cn(
              "px-4 py-2 text-sm font-secondary rounded-lg border border-border transition-colors",
              currentPage === totalPages
                ? "text-muted-foreground cursor-not-allowed"
                : "text-foreground hover:bg-muted"
            )}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

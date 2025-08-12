"use client";

import * as React from "react";
import Link from "next/link";
import { type Model } from "@/lib/models-data";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";

interface ModelListProps {
  models: Model[];
  searchValue?: string;
}

export function ModelList({ models, searchValue = "" }: ModelListProps) {
  // Filter models based on search value
  const filteredModels = React.useMemo(() => {
    if (!searchValue.trim()) {
      return models;
    }

    return models.filter((model) => {
      return model.name.toLowerCase().includes(searchValue.toLowerCase());
    });
  }, [models, searchValue]);

  return (
    <SidebarGroup className="px-0">
      <SidebarGroupContent>
        {filteredModels.map((model) => (
          <Link
            href={`/model/${model.id}`}
            key={model.id}
            className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 flex items-center gap-x-2"
          >
            <span className="line-clamp-1 whitespace-break-spaces">
              {model.name}
            </span>
          </Link>
        ))}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

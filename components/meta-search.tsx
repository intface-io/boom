"use client";

import * as React from "react";
import { Search, Command as CommandIcon, Bot } from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useGetAllModels } from "@/queries/get-all-models";
import { useRouter } from "next/navigation";

interface MetaSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MetaSearch({ open, onOpenChange }: MetaSearchProps) {
  const { data: models = [], isLoading } = useGetAllModels();
  const router = useRouter();

  const handleModelSelect = (modelId: string) => {
    router.push(`/chat/${modelId}`);
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <Tabs defaultValue="models" className="w-full p-4">
        <TabsList className="grid w-full grid-cols-1">
          <TabsTrigger value="models">
            <Bot className="w-4 h-4 mr-2" />
            Models
          </TabsTrigger>
        </TabsList>
        <TabsContent value="models">
          <CommandList>
            <CommandEmpty>
              {isLoading ? "Loading models..." : "No models found."}
            </CommandEmpty>
            <CommandGroup>
              {models.map((model) => (
                <CommandItem
                  key={model.id}
                  onSelect={() => handleModelSelect(model.id)}
                  className="cursor-pointer"
                >
                  <Bot />
                  <span>{model.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </TabsContent>
      </Tabs>
    </CommandDialog>
  );
}

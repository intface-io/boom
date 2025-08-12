"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { type Chat } from "@/lib/chats-data";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
import { useGetAllModels } from "@/queries/get-all-models";
import { useMetaSearch } from "@/components/meta-search-context";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface ChatListProps {
  chats: Chat[];
  searchValue?: string;
  onChatClick?: () => void;
}

export function ChatList({
  chats,
  searchValue = "",
  onChatClick,
}: ChatListProps) {
  const { data: models = [] } = useGetAllModels();
  const { toggle: toggleMetaSearch } = useMetaSearch();

  // Helper function to get model display name from model ID
  const getModelDisplayName = (modelId: string) => {
    const model = models.find((m) => m.id === modelId);
    return model ? model.name : modelId; // Fallback to ID if model not found
  };

  // Filter chats based on search value
  const filteredChats = React.useMemo(() => {
    if (!searchValue.trim()) {
      return chats;
    }

    return chats.filter((chat) => {
      const modelDisplayName = getModelDisplayName(chat.name);
      return modelDisplayName.toLowerCase().includes(searchValue.toLowerCase());
    });
  }, [chats, searchValue, models]);

  return (
    <SidebarGroup className="px-0">
      <SidebarGroupContent>
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              {searchValue.trim()
                ? "No chats found matching your search."
                : "No chats yet."}
            </p>
            <Button
              onClick={toggleMetaSearch}
              className="flex items-center gap-2"
              variant="default"
            >
              <Plus className="w-4 h-4" />
              New Chat
            </Button>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <Link
              href={`/chat/${chat.name}`}
              key={chat.name}
              onClick={onChatClick}
              className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 flex items-center gap-x-2"
            >
              <div className="flex flex-col items-start gap-2 shrink w-full">
                <div className="flex w-full items-center gap-2">
                  <span className="font-bold line-clamp-1 whitespace-break-spaces">
                    {getModelDisplayName(chat.name)}
                  </span>
                  <span className="ml-auto text-xs">{chat.date}</span>
                </div>
                <span className="line-clamp-1 text-xs whitespace-break-spaces">
                  {chat.lastMessage}
                </span>
              </div>
            </Link>
          ))
        )}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

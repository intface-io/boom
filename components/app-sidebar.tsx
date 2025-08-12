"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { House, List, MessageCircle, Plus } from "lucide-react";

import { NavUser } from "@/components/nav-user";
import { ChatList } from "@/components/chat-list";
import { ModelList } from "@/components/model-list";
import { useMetaSearch } from "@/components/meta-search-context";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { chatsData } from "@/lib/chats-data";
import { useGetAllModels } from "@/queries/get-all-models";

// Sample navigation data
const data = {
  user: {
    name: "BOOM",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Chats",
      url: "#",
      icon: MessageCircle,
      isActive: true,
    },
    {
      title: "Models",
      url: "#",
      icon: List,
      isActive: false,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  // Determine active item based on URL
  const getActiveItemFromPath = () => {
    if (pathname.startsWith("/chat")) {
      return (
        data.navMain.find((item) => item.title === "Chats") || data.navMain[0]
      );
    }
    if (pathname.startsWith("/model")) {
      return (
        data.navMain.find((item) => item.title === "Models") || data.navMain[1]
      );
    }
    return data.navMain[0]; // Default to Chats
  };

  const [activeItem, setActiveItem] = React.useState(getActiveItemFromPath());
  const [chats, setChats] = React.useState(chatsData);
  const [fromChatList, setFromChatList] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");
  const { setOpen } = useSidebar();
  const { toggle: toggleMetaSearch } = useMetaSearch();

  // Use TanStack Query for models
  const { data: models = [], isLoading: isLoadingModels } = useGetAllModels();

  // Update active item when pathname changes
  React.useEffect(() => {
    setActiveItem(getActiveItemFromPath());
  }, [pathname]);

  // Manage chat list when navigating to chat pages
  React.useEffect(() => {
    if (pathname.includes("/chat/")) {
      const modelId = pathname.split("/chat/")[1];
      if (modelId) {
        const decodedModelId = decodeURIComponent(modelId);

        console.log("Chat navigation detected:", {
          decodedModelId,
          fromChatList,
        });

        // If navigation came from chat list, don't reorder
        if (fromChatList) {
          console.log("Navigation from chat list - skipping reorder");
          setFromChatList(false); // Reset the flag
          return;
        }

        console.log(
          "Navigation from elsewhere - checking if need to add to list"
        );

        setChats((currentChats) => {
          // Find if this model already exists in chat list
          const existingChatIndex = currentChats.findIndex(
            (chat) => chat.name === decodedModelId
          );

          console.log("Existing chat index:", existingChatIndex);

          if (existingChatIndex === -1) {
            // Model doesn't exist in chat list, add it to the top
            console.log("Adding new chat to top");
            const newChat = {
              name: decodedModelId,
              date: "now",
              lastMessage: "Latest message",
            };
            return [newChat, ...currentChats];
          } else {
            // Model exists in chat list, don't change anything
            console.log("Chat already exists - no change needed");
            return currentChats;
          }
        });
      }
    }
  }, [pathname, fromChatList]);

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="#">
                  <div className="bg-[#0074D9] text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <House className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">BOOM</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {data.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      asChild
                      isActive={activeItem?.title === item.title}
                      className="px-2.5 md:px-2"
                    >
                      <Link
                        href={item.title === "Chats" ? "/chat" : "/model"}
                        onClick={() => setOpen(true)}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        {/* <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter> */}
      </Sidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarHeader className="gap-3.5 border-b p-4 flex flex-row items-center justify-between">
          <SidebarInput
            placeholder="Type to search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button
            onClick={toggleMetaSearch}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors cursor-pointer"
            title="Open MetaSearch (Cmd+K)"
          >
            <Plus className="size-6" />
          </button>
        </SidebarHeader>
        <SidebarContent>
          {activeItem.title === "Chats" && (
            <ChatList
              chats={chats}
              searchValue={searchValue}
              onChatClick={() => {
                console.log(
                  "Chat list item clicked - setting fromChatList to true"
                );
                setFromChatList(true);
              }}
            />
          )}
          {activeItem.title === "Models" && (
            <ModelList models={models} searchValue={searchValue} />
          )}
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  );
}

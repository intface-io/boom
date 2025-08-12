"use client";
import { useChat } from "@ai-sdk/react";
import { useParams } from "next/navigation";
import Chat from "@/components/chat";
import { DefaultChatTransport } from "ai";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { useMetaSearch } from "@/components/meta-search-context";
import { useGetAllModels } from "@/queries/get-all-models";
import { useMemo } from "react";

export default function Home() {
  const params = useParams();
  // Handle catch-all segments: modelId will be an array of strings
  const modelIdArray = params.modelId as string[] | undefined;
  const modelId = modelIdArray ? modelIdArray.join("/") : "";
  const { toggle } = useMetaSearch();

  // Get models data to display the model name
  const { data: models = [] } = useGetAllModels();

  // Get the model display name
  const modelDisplayName = useMemo(() => {
    const model = models.find((m) => m.id === decodeURIComponent(modelId));
    return model ? model.name : decodeURIComponent(modelId); // Fallback to ID if model not found
  }, [models, modelId]);

  const {
    messages: chatMessages,
    sendMessage,
    status,
    stop,
  } = useChat({
    transport: new DefaultChatTransport({
      body: {
        modelId: decodeURIComponent(modelId),
      },
    }),
  });

  const handleSend = async (message: string) => {
    sendMessage({ text: message });
  };

  const handleStop = () => {
    stop();
  };

  // If no model ID, show placeholder
  if (!modelId) {
    return (
      <div className="flex flex-col h-full">
        <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <div className="flex items-center grow">
            <h1 className="text-lg font-semibold">Chat</h1>
          </div>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center p-8">
            <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
              Select a model to start chatting
            </h2>
            <p className="text-gray-500 dark:text-gray-500">
              Choose a model from the sidebar or use the search to begin a
              conversation.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <div className="flex items-center grow">
          <h1 className="text-lg font-semibold">{modelDisplayName}</h1>
        </div>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center">
        <Chat
          status={status}
          messages={chatMessages}
          onSend={handleSend}
          onStop={handleStop}
        />
      </div>
    </div>
  );
}

"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RealtimeProvider } from "@upstash/realtime/client";
import { useState } from "react";

export const Providers = ({ children }: { children: React.ReactNode }) => {
	// Across re-render -> re-generate QueryClient so that it never stales
	const [queryClient] = useState(() => new QueryClient());

	return (
		<RealtimeProvider>
			<QueryClientProvider client={queryClient}>
				{children}
			</QueryClientProvider>
		</RealtimeProvider>
	);
};

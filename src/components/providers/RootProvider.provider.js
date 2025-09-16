import ReactQueryProvider from "@/components/providers/ReactQuery.provider";

import NextAuthProvider from "@/components/providers/NextAuth.provider";

export default async function RootProvider({ children }) {
  return (
    <ReactQueryProvider>
      <NextAuthProvider>{children}</NextAuthProvider>
    </ReactQueryProvider>
  );
}

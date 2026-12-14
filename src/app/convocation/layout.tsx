import ConvocationHeader from "@/components/header/ConvocationHeader";
import InnerHead from "@/components/header/InnerHead/InnerHead";
import MainWrapper from "@/components/MainWrapper";
import apiFetch from "@/lib/api";
import { notFound } from "next/navigation";

export default async function ConvocationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data, error } = await apiFetch(`modular/convocation`);

  if (error || !data.status) notFound();

  const headData = data?.data;

  return (
    <>
      <ConvocationHeader />
      <MainWrapper>
        <main className="site_main">
          {/* <InnerHead headData={headData} /> */}
          {children}
        </main>
      </MainWrapper>
    </>
  );
}

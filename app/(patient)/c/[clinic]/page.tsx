import { EntryPage } from "@/features/patient/entry";

export default async function Page({
  params,
}: {
  params: Promise<{ clinic: string }>;
}) {
  const { clinic } = await params;
  return <EntryPage clinic={clinic} />;
}

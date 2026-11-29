import { StudioDirector } from "./studio-director";

export const metadata = {
  title: "Studio Director — CodePulse",
  description: "Multi-perspective live esports spectator studio with automated director AI",
};

export default async function SpectatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <StudioDirector battleId={id} />;
}

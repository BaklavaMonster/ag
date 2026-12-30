import PreviousSections from "./PreviousSections";
import EditorialPage from "../../components/EditorialPage";
import { getPage } from "../../lib/artist";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return { title: getPage("artist").title };
}

export default function AboutPage() {
  return (
    <>
      <PreviousSections />
      <EditorialPage name="artist" />
    </>
  );
}

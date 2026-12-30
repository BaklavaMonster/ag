import ArchiveOverview from "../../components/ArchiveOverview";
import EditorialPage from "../../components/EditorialPage";
import { press } from "../../content/archive";
import { getPage } from "../../lib/artist";
import { getPressArchive } from "../../lib/press";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return { title: getPage("press").title };
}

export default function PressPage() {
  const { title, groups, highlights } = getPressArchive();
  if (!title || !highlights.length) return <EditorialPage name="press" />;

  return (
    <ArchiveOverview
      id="press-media"
      title={title}
      fullLabel={press.fullList}
      highlights={highlights}
      groups={groups}
    />
  );
}

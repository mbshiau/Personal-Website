import { Navigate, useParams } from "react-router";

/** Old per-track URLs (/album/:albumId/:entryId) now open the track in the album's side panel. */
export function EntryPage() {
  const { albumId, entryId } = useParams();
  return <Navigate to={`/album/${albumId}?track=${entryId}`} replace />;
}

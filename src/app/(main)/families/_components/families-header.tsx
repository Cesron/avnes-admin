import { ListHeader } from "@/components/layout/list-header";
import { getNextPenpalCode } from "@/services/families/get-next-penpal-code";
import { CreateFamilyDialog } from "./create-family-dialog";

export async function FamiliesHeader({ canCreate }: { canCreate: boolean }) {
  const suggestedPenpalCode = canCreate ? await getNextPenpalCode() : null;

  return (
    <ListHeader title="Familias">
      {suggestedPenpalCode !== null ? (
        <CreateFamilyDialog suggestedPenpalCode={suggestedPenpalCode} />
      ) : null}
    </ListHeader>
  );
}

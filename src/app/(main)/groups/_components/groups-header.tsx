import { ListHeader } from "@/components/layout/list-header";
import { getClubsOptions } from "@/services/clubs/get-clubs-options";
import { getMentorsOptions } from "@/services/mentors/get-mentors-options";
import { CreateGroupDialog } from "./create-group-dialog";

export async function GroupsHeader() {
  const [clubs, mentors] = await Promise.all([
    getClubsOptions(),
    getMentorsOptions(),
  ]);

  return (
    <ListHeader title="Grupos">
      <CreateGroupDialog clubs={clubs} mentors={mentors} />
    </ListHeader>
  );
}

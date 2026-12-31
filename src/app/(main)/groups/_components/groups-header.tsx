import { PlusCircleIcon } from "lucide-react";

import { ListHeader } from "@/components/layout/list-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getClubsOptions } from "@/services/clubs/get-clubs-options";
import { getMentorsOptions } from "@/services/mentors/get-mentors-options";
import { CreateGroupForm } from "./create-group-form";

export async function GroupsHeader() {
  const [clubs, mentors] = await Promise.all([
    getClubsOptions(),
    getMentorsOptions(),
  ]);

  return (
    <ListHeader title="Grupos">
      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar Grupo
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Grupo</DialogTitle>
            <DialogDescription>
              Ingresa los datos del nuevo grupo. Debes seleccionar un club y una
              mentora.
            </DialogDescription>
          </DialogHeader>

          <CreateGroupForm clubs={clubs} mentors={mentors} />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

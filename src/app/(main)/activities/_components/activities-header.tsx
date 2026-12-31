"use client";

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
import type { GroupOption } from "@/services/groups/get-groups-options";
import { CreateActivityForm } from "./create-activity-form";

interface ActivitiesHeaderProps {
  groupsOptions: GroupOption[];
}

export function ActivitiesHeader({ groupsOptions }: ActivitiesHeaderProps) {
  return (
    <ListHeader title="Actividades">
      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar Actividad
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Crear Nueva Actividad</DialogTitle>
            <DialogDescription>
              Ingresa los datos de la nueva actividad.
            </DialogDescription>
          </DialogHeader>

          <CreateActivityForm groupsOptions={groupsOptions} />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

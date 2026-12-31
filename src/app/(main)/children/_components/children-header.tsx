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
import type { FamilyOption } from "@/services/families/get-families-options";
import { CreateChildForm } from "./create-child-form";

interface ChildrenHeaderProps {
  familiesOptions: FamilyOption[];
}

export function ChildrenHeader({ familiesOptions }: ChildrenHeaderProps) {
  return (
    <ListHeader title="Niños">
      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar Niño
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Niño/Niña</DialogTitle>
            <DialogDescription>
              Ingresa los datos del nuevo niño o niña.
            </DialogDescription>
          </DialogHeader>

          <CreateChildForm familiesOptions={familiesOptions} />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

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
import { CreateMentorForm } from "./create-mentor-form";

export function MentorsHeader() {
  return (
    <ListHeader title="Mentoras">
      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar Mentora
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nueva Mentora</DialogTitle>
            <DialogDescription>
              Ingresa los datos de la nueva mentora. El teléfono y email son
              opcionales pero deben ser únicos.
            </DialogDescription>
          </DialogHeader>

          <CreateMentorForm />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

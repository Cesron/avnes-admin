"use client";

import { PlusCircleIcon } from "lucide-react";
import { useState } from "react";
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
import { CreateUserForm } from "./create-user-form";

type MentorOption = { id: string; name: string };

interface UsersHeaderProps {
  mentorsOptions: MentorOption[];
}

export function UsersHeader({ mentorsOptions }: UsersHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <ListHeader title="Usuarios">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar Usuario
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Usuario</DialogTitle>
            <DialogDescription>
              Ingresa los datos del nuevo usuario. Si el rol es Mentora, deberás
              vincularlo a una mentora existente.
            </DialogDescription>
          </DialogHeader>
          <CreateUserForm
            mentorsOptions={mentorsOptions}
            onSuccess={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

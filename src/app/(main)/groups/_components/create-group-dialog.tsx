"use client";

import { PlusCircleIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CreateGroupForm } from "./create-group-form";

// The trigger and its slotted child share this client boundary: Radix cannot
// clone a streamed Server Component child consistently during SSR.
export function CreateGroupDialog(
  props: ComponentProps<typeof CreateGroupForm>,
) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircleIcon />
          Agregar grupo
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar grupo</DialogTitle>
          <DialogDescription>
            Ingresa los datos del nuevo grupo. Debes seleccionar un club y una
            mentora.
          </DialogDescription>
        </DialogHeader>
        <CreateGroupForm {...props} />
      </DialogContent>
    </Dialog>
  );
}

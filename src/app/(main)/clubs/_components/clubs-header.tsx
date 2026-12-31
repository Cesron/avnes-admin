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
import { CreateClubForm } from "./create-club-form";

export function ClubsHeader() {
  return (
    <ListHeader title="Clubes">
      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar club
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Agregar club</DialogTitle>
            <DialogDescription>
              Ingresa el nombre del nuevo club. El nombre debe ser único.
            </DialogDescription>
          </DialogHeader>

          <CreateClubForm />
        </DialogContent>
      </Dialog>
    </ListHeader>
  );
}

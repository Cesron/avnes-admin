# AVNES Admin

Sistema de administración para AVNES construido con Next.js.

La arquitectura, la actualización de Next.js y los pendientes de seguridad se documentan en la [revisión del 31 de octubre de 2026](docs/revision-dependencias-2026-10-31.md).

## Aplicación instalable (PWA)

La app se instala como **AVNES**, con el mismo favicon y logo de
`avnes-coming-soon`. Usa el manifiesto nativo de App Router
(`src/app/manifest.ts`), sin plugins ni service worker: el panel siempre necesita
conexión a internet. No se guardan datos del panel para usarlos sin conexión.

El manifiesto solicita `display: standalone`: abre la app sin barra de
direcciones y permite conservar la barra de estado (hora, batería y conexión).
En iPhone/iPad se usa el estilo de barra de estado `default`. El sistema operativo
controla su presentación final. Se respetan las áreas seguras de la pantalla y
se permite el zoom. Sus márgenes se aplican al contenedor `.app-safe-area`, no al
`body`, para evitar que el bloqueo de scroll del sidebar o de los diálogos los
sobrescriba al abrirse.

### Instalación

Publicar el panel en **HTTPS**. Los archivos del manifiesto e iconos deben ser
públicos, sin redirecciones al login. El botón **Instalar aplicación** aparece en
el login y en el menú lateral y se oculta al abrir AVNES en modo aplicación.

- **Android (Chrome):** tocar el botón y confirmar el diálogo nativo cuando esté
  disponible. Como alternativa, menú ⋮ → Instalar aplicación / Agregar a pantalla
  principal.
- **iPhone/iPad (Safari):** el botón muestra la guía: Compartir → Agregar a
  pantalla de inicio → activar Abrir como app, si aparece → Agregar.
- **Computadora (Chrome/Edge):** usar el botón o la opción Instalar del navegador.

El navegador decide cuándo ofrece el diálogo nativo. Si no está disponible,
se muestran instrucciones; la instalación no es automática.

### Iconos y verificación

`src/app/favicon.ico` es una copia exacta del favicon original. `public/logo.png`
conserva el logo original de 400 × 400. Los PNG de `public/icons` se derivan de ese
mismo diseño: 192 y 512 px para el manifiesto, 180 px para Apple y una variante
maskable de 512 px con margen para evitar recortes en Android.

1. Ejecutar `npm run build` y `npm start` (localhost permite probar la instalación
   desde la misma computadora).
2. Verificar `/manifest.webmanifest`, `/favicon.ico` y los iconos en `/icons/`.
3. En Chrome DevTools → Application → Manifest, comprobar nombre, iconos y
   ausencia de errores de instalación.
4. En un teléfono, abrir el dominio HTTPS, instalar y lanzar desde el icono.
   Comprobar login, navegación, áreas seguras, orientación vertical/horizontal y
   que el botón de instalación ya no aparezca dentro de la app.
5. Sin conexión, las consultas y registros requieren recuperar la red; no hay
   funcionamiento sin conexión ni sincronización de cambios pendientes.

Referencias: [guía oficial de Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps),
[modos de visualización](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/display)
y [apps de pantalla de inicio en iOS/iPadOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

## Guía de Desarrollo

### Recuperación de contraseña y perfil

Para actualizar una instalación existente, ejecuta la [migración de teléfono de usuario](src/db/migrations/2026-11-22-add-user-phone.sql)
en PostgreSQL antes de desplegar. Las instalaciones nuevas que carguen `src/db/schema.sql` deben crear
primero las tablas de Better Auth, como requiere la tabla de mentoras.

Configura estas variables en `.env` para desarrollo y en el entorno del servidor
para producción:

```dotenv
BETTER_AUTH_URL=https://panel.example.org
RESEND_API_KEY=
RESEND_FROM_EMAIL="AVNES <cuentas@example.org>"
```

Usa la URL pública del panel en `BETTER_AUTH_URL` y un remitente de un
[dominio verificado en Resend](https://resend.com/docs/dashboard/domains/introduction).
Mantén desactivado el seguimiento de clics en el dominio que envía los enlaces
de recuperación. Guarda la clave únicamente en el entorno del servidor.

En el login, **¿Olvidaste tu contraseña?** envía un enlace de un solo uso con
vigencia de 30 minutos. Desde el menú de cuenta, **Mi perfil** permite editar
el nombre, el teléfono personal, la foto y la contraseña. El teléfono es un
dato de la cuenta, separado de los datos de contacto de la ficha de Mentoras.

### Migración de notas e historia

Antes de publicar la versión en una instalación existente, ejecuta
[`2026-11-22-add-child-notes-family-history.sql`](src/db/migrations/2026-11-22-add-child-notes-family-history.sql)
en PostgreSQL. La migración agrega dos columnas opcionales y se puede volver a
ejecutar. Las instalaciones nuevas ya las incluyen en `src/db/schema.sql`.

### Módulo de universitarios

Solo los administradores ven **Universitarios** (`/university-students`) y
**Universidades** (`/universities`). El servidor verifica el rol en las páginas
y en cada acción de guardado.

Para actualizar una instalación existente, **antes de desplegar**, ejecuta en
PostgreSQL y en este orden:

1. [`2026-12-31-add-university-students.sql`](src/db/migrations/2026-12-31-add-university-students.sql)
2. [`2026-12-31-add-university-student-contact.sql`](src/db/migrations/2026-12-31-add-university-student-contact.sql)

Se pueden volver a ejecutar. Las instalaciones nuevas ya las incluyen en
`src/db/schema.sql`. Los datos de los universitarios viven solo en la base de
datos; no agregues exportaciones ni archivos con datos personales al repositorio.

- **Teléfono:** se guarda con 8 dígitos, sin código de país, espacios ni guiones.
- **Familia:** el código Penpal enlaza la ficha con la familia que lo tenga. Si
  aún no existe, el código se conserva y el enlace aparece al crearla.
- **Graduación:** los años restantes se calculan al mostrar la ficha, con la fecha
  de El Salvador. No se muestran para los estados Graduado y Withdrew.
- **Motivo:** es obligatorio en Inactivo, No elegible y Desconocido, y se borra al
  pasar a otro estado.
- **Fotos:** usan enlaces de Drive. Mientras sean privadas se muestran las
  iniciales; al compartirlas con «Cualquier persona con el enlace» se ven sin
  cambiar la ficha.

Pruebas con un esquema temporal que se revierte al terminar:

```powershell
node --env-file=.env --import tsx --test tests/university-students.test.ts
```

### Historial de asistencia por niño

Desde Niños → Historial de asistencia se accede a
`/children/[childId]/attendance`. Incluye fechas inclusivas, presentes, ausentes,
justificados, notas y páginas de 25 registros. El resumen abarca todo el filtro;
las actividades sin registro no se interpretan como ausencias.

Administradores y coordinadores pueden consultar cualquier niño. Para las
mentoras, el servidor verifica la pertenencia activa del niño a un grupo de la
mentora vinculada a la sesión; también protege el acceso por URL directa. Una
mentora sin vinculación o grupos no obtiene acceso. Una vez autorizado el niño,
se muestra su historial registrado completo, incluido el de grupos anteriores.

Pruebas de filtros, resumen y permisos (solo lectura):

```powershell
$env:PGOPTIONS='-c default_transaction_read_only=on'
node --env-file=.env --import tsx --test tests/child-attendance-history.test.ts
```

### Acceso de mentoras a familias

Las mentoras tienen acceso a **Familias** desde el menú. Solo ven las familias
de niños con membresía activa en sus grupos, y pueden editar la historia
familiar y los enlaces de foto y biografía. El código penpal es de solo lectura
y no pueden crear familias.
La búsqueda, la paginación y las opciones de familia en Niños respetan el mismo
alcance; las tarjetas muestran solo los niños a los que la mentora tiene acceso.
Una mentora sin vinculación o sin niños activos no obtiene familias.

El servidor obtiene el alcance de la sesión y vuelve a verificarlo al guardar.
También rechaza cambios de código penpal enviados directamente por una mentora.
Administradores y coordinadores conservan la consulta, creación y edición
completas. Una familia compartida puede ser editada por las mentoras de cualquiera
de sus niños activos.

Pruebas de lectura, edición y permisos con tablas temporales y reversión al
terminar, sin modificar registros reales:

```powershell
node --env-file=.env --import tsx --test tests/family-permissions.test.ts
```

### Paginación de familias y niños

Ambas listas muestran 24 registros por página. Usan cursores por código penpal
e ID, con navegación anterior/siguiente y filtros en la URL. PostgreSQL devuelve
como máximo 25 registros: el adicional determina si hay otra página. No se usa
`OFFSET` ni se cuenta toda la lista en cada navegación. Los detalles de las
familias se agregan después de limitar la página. El tamaño se configura en
`src/lib/pagination.ts`.

Los niños se muestran una vez por ID; cuando pertenecen a varios grupos, se
muestra el primer grupo por nombre entre los que coinciden con el filtro. El
alcance de las mentoras se obtiene de la sesión en el servidor.

Pruebas de recorrido completo, navegación inversa, filtros y alcance vacío:

```powershell
$env:PGOPTIONS='-c default_transaction_read_only=on'
node --env-file=.env --import tsx --test tests/pagination.test.ts
```

Las pruebas usan consultas de lectura. Sin `DB_HOST` se omite la prueba de
integración; la validación de cursores se ejecuta igualmente.

### Estructura de Carpetas para CRUDs

Cada módulo de CRUD sigue la siguiente estructura de carpetas:

```
app/(main)/[modulo]/
├── page.tsx
├── _components/
│   ├── [modulo]-header.tsx
│   ├── [modulo]-table.tsx
│   └── create-[entidad]-form.tsx
├── _hooks/
│   └── use-create-[entidad]-form.ts
└── _lib/
    ├── create-[entidad].schema.ts
    └── create-[entidad].action.ts
```

### Crear un Nuevo Registro (CREATE)

Para implementar la funcionalidad de creación de registros, sigue estos pasos:

#### 1. Crear el Schema de Validación

Archivo: `_lib/create-[entidad].schema.ts`

```typescript
import { z } from "zod";

export const create[Entidad]Schema = z.object({
  name: z
    .string(),
  // Agregar más campos según sea necesario
});

export type Create[Entidad]FormData = z.infer<typeof create[Entidad]Schema>;
```

**Directrices:**

- Usar validaciones apropiadas según el tipo de dato
- Incluir mensajes de error descriptivos en español
- Aplicar `.trim()` a campos de texto
- Exportar el tipo inferido para TypeScript

#### 2. Crear el Server Action

Archivo: `_lib/create-[entidad].action.ts`

```typescript
"use server";

import { actionClient } from "@/lib/safe-action";
import { sql } from "@/lib/sql";
import { CustomError } from "@/utils/custom-error";
import { create[Entidad]Schema } from "./create-[entidad].schema";

export const create[Entidad]Action = actionClient
  .inputSchema(create[Entidad]Schema)
  .action(async ({ parsedInput: { name } }) => {
    // Logica para la validación e inserción en la base de datos
  });
```

**Directrices:**

- Usar `"use server"` al inicio del archivo
- Usar `actionClient` de safe-action
- Usar `CustomError` para errores personalizados

#### 3. Crear el Custom Hook

Archivo: `_hooks/use-create-[entidad]-form.ts`

```typescript
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { create[Entidad]Action } from "../_lib/create-[entidad].action";
import {
  Create[Entidad]FormData,
  create[Entidad]Schema,
} from "../_lib/create-[entidad].schema";

export function useCreate[Entidad]Form() {
  const [loading, setLoading] = useState(false);

  const form = useForm<Create[Entidad]FormData>({
    resolver: zodResolver(create[Entidad]Schema),
    defaultValues: {
      name: "",
    },
  });

  async function onSubmit(data: Create[Entidad]FormData) {
    const toastId = toast.loading("Creando...");
    setLoading(true);

    const { serverError } = await create[Entidad]Action(data);

    if (serverError) {
      toast.error(serverError, { id: toastId });
      setLoading(false);
      return;
    }

    toast.success("Registro creado exitosamente", { id: toastId });
    setLoading(false);
  }

  return { form, onSubmit, loading };
}
```

**Directrices:**

- Usar `react-hook-form` con `zodResolver`
- Manejar estado de `loading`
- Mostrar toasts en español (loading, error, success)
- Resetear el formulario después de creación exitosa

#### 4. Crear el Componente de Formulario

Archivo: `_components/create-[entidad]-form.tsx`

```typescript
"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller } from "react-hook-form";
import { useCreate[Entidad]Form } from "../_hooks/use-create-[entidad]-form";

export function Create[Entidad]Form() {
  const { form, onSubmit, loading } = useCreate[Entidad]Form();

  return (
    <form id="form-create-[entidad]" onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-[entidad]-name">
                Nombre
              </FieldLabel>
              <Input
                {...field}
                id="form-create-[entidad]-name"
                aria-invalid={fieldState.invalid}
                placeholder="Ingresa el nombre"
                autoComplete="off"
              />

              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <Field>
          <Button type="submit" disabled={loading}>
            {loading ? "Creando..." : "Crear"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
```

**Directrices:**

- Usar `"use client"` al inicio
- Usar `Controller` de react-hook-form para cada campo
- Incluir validación visual con `data-invalid`
- Mostrar errores con `FieldError`
- IDs descriptivos para accesibilidad
- Deshabilitar botón durante loading

#### 5. Integrar en el Header con Dialog

Archivo: `_components/[modulo]-header.tsx`

```typescript
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusCircleIcon } from "lucide-react";
import { Create[Entidad]Form } from "./create-[entidad]-form";

export function [Modulo]Header() {
  return (
    <header>
      {/* Breadcrumbs y otros elementos... */}

      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircleIcon />
            Agregar [Entidad]
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nueva [Entidad]</DialogTitle>
            <DialogDescription>
              Ingresa los datos de la nueva [entidad].
            </DialogDescription>
          </DialogHeader>

          <Create[Entidad]Form />
        </DialogContent>
      </Dialog>
    </header>
  );
}
```

**Directrices:**

- El Dialog se maneja de forma no controlada
- Incluir DialogHeader con título y descripción claros

### Editar un Registro (EDIT/UPDATE)

Para implementar la funcionalidad de edición de registros, sigue estos pasos:

#### 1. Crear el Contexto de Edición

Archivo: `_context/edit-[entidad]-context.tsx`

```typescript
"use client";

import type { [Entidad] } from "@/types/[entidad]";
import { createContext, useContext, useState, type ReactNode } from "react";

type Edit[Entidad]ContextType = {
  isOpen: boolean;
  [entidad]ToEdit: [Entidad] | null;
  openEditDialog: ([entidad]: [Entidad]) => void;
  closeEditDialog: () => void;
};

const Edit[Entidad]Context = createContext<Edit[Entidad]ContextType | undefined>(
  undefined
);

export function Edit[Entidad]Provider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [[entidad]ToEdit, set[Entidad]ToEdit] = useState<[Entidad] | null>(null);

  const openEditDialog = ([entidad]: [Entidad]) => {
    set[Entidad]ToEdit([entidad]);
    setIsOpen(true);
  };

  const closeEditDialog = () => {
    setIsOpen(false);
    // Limpiamos el registro después de que se cierre la animación del modal
    setTimeout(() => set[Entidad]ToEdit(null), 200);
  };

  return (
    <Edit[Entidad]Context.Provider
      value={{
        isOpen,
        [entidad]ToEdit,
        openEditDialog,
        closeEditDialog,
      }}
    >
      {children}
    </Edit[Entidad]Context.Provider>
  );
}

export function useEdit[Entidad]() {
  const context = useContext(Edit[Entidad]Context);
  if (context === undefined) {
    throw new Error("useEdit[Entidad] must be used within an Edit[Entidad]Provider");
  }
  return context;
}
```

**Directrices:**

- Usar `"use client"` al inicio
- Crear un contexto para manejar el estado del modal y el registro a editar
- El timeout en `closeEditDialog` permite que la animación del modal termine antes de limpiar el estado
- Exportar un custom hook para acceder al contexto fácilmente
- Validar que el hook se use dentro del provider

#### 2. Crear el Schema de Validación para Edición

Archivo: `_lib/edit-[entidad].schema.ts`

```typescript
import { z } from "zod";

export const edit[Entidad]Schema = z.object({
  id: z.number(),
  name: z.string(),
  // Agregar más campos según sea necesario
});

export type Edit[Entidad]FormData = z.infer<typeof edit[Entidad]Schema>;
```

**Directrices:**

- Incluir el campo `id` para identificar el registro a actualizar
- Usar las mismas validaciones que en el schema de creación
- Mantener consistencia en los mensajes de error

#### 3. Crear el Server Action para Actualizar

Archivo: `_lib/edit-[entidad].action.ts`

```typescript
"use server";

import { actionClient } from "@/lib/safe-action";
import { sql } from "@/lib/sql";
import { CustomError } from "@/utils/custom-error";
import { edit[Entidad]Schema } from "./edit-[entidad].schema";

export const edit[Entidad]Action = actionClient
  .inputSchema(edit[Entidad]Schema)
  .action(async ({ parsedInput: { id, name } }) => {
    // Lógica para validar y actualizar el registro en la base de datos
  });
```

**Directrices:**

- Usar `"use server"` al inicio del archivo
- Validar que el registro exista antes de actualizar
- Verificar que no haya duplicados (excluyendo el registro actual con `id != $2`)

#### 4. Crear el Custom Hook para el Formulario de Edición

Archivo: `_hooks/use-edit-[entidad]-form.ts`

```typescript
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useEdit[Entidad] } from "../_context/edit-[entidad]-context";
import { edit[Entidad]Action } from "../_lib/edit-[entidad].action";
import {
  Edit[Entidad]FormData,
  edit[Entidad]Schema,
} from "../_lib/edit-[entidad].schema";

export function useEdit[Entidad]Form() {
  const [loading, setLoading] = useState(false);
  const { [entidad]ToEdit, closeEditDialog } = useEdit[Entidad]();

  const form = useForm<Edit[Entidad]FormData>({
    resolver: zodResolver(edit[Entidad]Schema),
    defaultValues: {
      id: 0,
      name: "",
    },
  });

  // Actualizar el formulario cuando cambie el registro a editar
  useEffect(() => {
    if ([entidad]ToEdit) {
      form.reset({
        id: [entidad]ToEdit.id,
        name: [entidad]ToEdit.name,
        // Agregar más campos según sea necesario
      });
    }
  }, [[entidad]ToEdit, form]);

  async function onSubmit(data: Edit[Entidad]FormData) {
    const toastId = toast.loading("Actualizando...");
    setLoading(true);

    const { serverError } = await edit[Entidad]Action(data);

    if (serverError) {
      toast.error(serverError, { id: toastId });
      setLoading(false);
      return;
    }

    toast.success("Registro actualizado exitosamente", { id: toastId });
    setLoading(false);
    closeEditDialog();
  }

  return { form, onSubmit, loading };
}
```

**Directrices:**

- Usar `useEffect` para actualizar el formulario cuando cambie el registro a editar
- Usar `form.reset()` para rellenar el formulario con los valores actuales
- Cerrar el dialog después de una actualización exitosa
- No resetear el formulario después de editar (se cierra el modal)

#### 5. Crear el Componente de Formulario de Edición

Archivo: `_components/edit-[entidad]-form.tsx`

```typescript
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller } from "react-hook-form";
import { useEdit[Entidad] } from "../_context/edit-[entidad]-context";
import { useEdit[Entidad]Form } from "../_hooks/use-edit-[entidad]-form";

export function Edit[Entidad]Form() {
  const { isOpen, closeEditDialog } = useEdit[Entidad]();
  const { form, onSubmit, loading } = useEdit[Entidad]Form();

  return (
    <Dialog open={isOpen} onOpenChange={closeEditDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar [Entidad]</DialogTitle>
          <DialogDescription>
            Modifica los datos del registro.
          </DialogDescription>
        </DialogHeader>

        <form id="form-edit-[entidad]" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-[entidad]-name">
                    Nombre
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-edit-[entidad]-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ingresa el nombre"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Field>
              <Button type="submit" disabled={loading}>
                {loading ? "Actualizando..." : "Actualizar"}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

**Directrices:**

- El Dialog es controlado desde el contexto (`open={isOpen}`)
- Usar `onOpenChange` para cerrar el dialog cuando el usuario hace click fuera o presiona ESC
- El formulario va directamente dentro del DialogContent (no usar DialogTrigger aquí)
- Este componente se renderiza una sola vez en la página, no por cada fila de la tabla

#### 6. Crear el Componente de Acciones

Archivo: `_components/[entidad]-actions.tsx`

```typescript
"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { [Entidad] } from "@/types/[entidad]";
import { EditIcon } from "lucide-react";
import { useEdit[Entidad] } from "../_context/edit-[entidad]-context";

type [Entidad]ActionsProps = {
  [entidad]: [Entidad];
};

export function [Entidad]Actions({ [entidad] }: [Entidad]ActionsProps) {
  const { openEditDialog } = useEdit[Entidad]();

  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => openEditDialog([entidad])}
          >
            <EditIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Editar [Entidad]</TooltipContent>
      </Tooltip>
    </div>
  );
}
```

**Directrices:**

- Usar `"use client"` al inicio
- Usar el icono `EditIcon` de lucide-react
- Incluir un Tooltip descriptivo
- El botón llama a `openEditDialog` pasando el registro completo
- Este componente se renderiza en cada fila de la tabla

#### 7. Modificar la Tabla para Agregar Columna de Acciones

Archivo: `_components/[modulo]-table.tsx`

```typescript
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { get[Entidades] } from "@/services/[modulo]/get-[entidades]";
import { [Entidad]Actions } from "./[entidad]-actions";

export async function [Modulo]Table() {
  const [entidades] = await get[Entidades]();

  return (
    <div className="overflow-hidden rounded-lg border my-4">
      <Table>
        <TableHeader className="bg-muted sticky top-0 z-10">
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead className="w-[100px]">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[entidades].map(([entidad]) => (
            <TableRow key={[entidad].id}>
              <TableCell className="font-medium">{[entidad].id}</TableCell>
              <TableCell>
                <div className="font-medium text-base">{[entidad].name}</div>
              </TableCell>
              <TableCell>
                <[Entidad]Actions [entidad]={[entidad]} />
              </TableCell>
            </TableRow>
          ))}

          {[entidades].length === 0 && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center text-muted-foreground"
              >
                No hay registros
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
```

**Directrices:**

- Agregar una columna `<TableHead>` para "Acciones" con ancho fijo (`w-[100px]`)
- Agregar `<TableCell>` con el componente de acciones en cada fila
- Actualizar el `colSpan` en el mensaje de "no hay registros" para incluir todas las columnas
- Pasar el registro completo al componente de acciones

#### 8. Envolver la Página con el Provider

Archivo: `page.tsx`

```typescript
import { verifySession } from "@/lib/auth-utils";
import { [Modulo]Header } from "./_components/[modulo]-header";
import { [Modulo]Table } from "./_components/[modulo]-table";
import { Edit[Entidad]Provider } from "./_context/edit-[entidad]-context";
import { Edit[Entidad]Form } from "./_components/edit-[entidad]-form";

export default async function [Modulo]Page() {
  await verifySession();

  return (
    <Edit[Entidad]Provider>
      <[Modulo]Header />

      <[Modulo]Table />

      <Edit[Entidad]Form />
    </Edit[Entidad]Provider>
  );
}
```

**Directrices:**

- Envolver todo el contenido con el `Edit[Entidad]Provider`
- Renderizar el `Edit[Entidad]Form` **una sola vez** al final, fuera de la tabla

#### Estructura Final para Edición

```
app/(main)/[modulo]/
├── page.tsx (modificado - envolver con provider)
├── _components/
│   ├── [modulo]-table.tsx (modificado - agregar columna de acciones)
│   ├── [entidad]-actions.tsx (nuevo)
│   └── edit-[entidad]-form.tsx (nuevo)
├── _context/
│   └── edit-[entidad]-context.tsx (nuevo)
├── _hooks/
│   └── use-edit-[entidad]-form.ts (nuevo)
└── _lib/
    ├── edit-[entidad].schema.ts (nuevo)
    └── edit-[entidad].action.ts (nuevo)
```

---

### Utilidades Disponibles

#### `normalizeString(str: string): string`

Normaliza un string eliminando tildes y convirtiéndolo a minúsculas. Útil para comparaciones.

**Uso:**

```typescript
import { normalizeString } from "@/utils/normalize-string";

const normalized = normalizeString("José"); // "jose"
```

#### `CustomError`

Clase para crear errores personalizados con códigos de estado HTTP.

**Uso:**

```typescript
import { CustomError } from "@/utils/custom-error";

throw CustomError.badRequest("Mensaje de error");
throw CustomError.unauthorized("No autorizado");
```

---

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

export function PeopleList({
  title,
  basePath,
  people,
}: {
  title: string;
  basePath: "/children" | "/university-students";
  people: { id: string; name: string }[];
}) {
  if (people.length === 0) return null;

  return (
    <div className="space-y-2 rounded-xl border bg-card p-5">
      <h3 className="text-base font-semibold">{title}</h3>
      <ul className="divide-y">
        {people.map((person) => (
          <li key={person.id}>
            <Link
              href={`${basePath}/${person.id}`}
              aria-label={`Ver perfil de ${person.name}`}
              className="flex min-h-11 items-center justify-between gap-3 rounded-md px-2 text-sm wrap-anywhere hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              {person.name}
              <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

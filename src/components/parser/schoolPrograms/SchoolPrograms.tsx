import NoData from "@/components/ui/NoData";
import apiFetch from "@/lib/api";
import Link from "next/link";

interface ProgramInterface {
  id: number;
  name: string;
  slug: string;
}

interface ProgramsResponse {
  data?: ProgramInterface[];
  status?: boolean;
}

export default async function SchoolPrograms({
  schoolId,
  params,
}: {
  schoolId?: number;
  params?: string;
}) {
  if (schoolId == null) return null;

  const { data, error } = await apiFetch(`all-programs?school=${schoolId}`);

  if (error || !data)
    throw new Error(`Failed to fetch programs${error ? `: ${error}` : ""}`);

  const response = data as ProgramInterface[] | ProgramsResponse;
  if (!Array.isArray(response) && response.status === false) {
    throw new Error("Failed to fetch programs");
  }

  const programs = Array.isArray(response) ? response : (response.data ?? []);
  if (programs.length === 0) return null;

  return (
    <ul className="our_department_list">
      {programs.map((program) => (
        <li key={program.id}>
          <span>
            <Link
              href={`/programs/${program.slug}?school=${schoolId}&schoolSlug=${params}`}
            >
              {program.name}
            </Link>
          </span>
        </li>
      ))}
    </ul>
  );
}

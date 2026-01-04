import { createFileRoute, Link, type LinkProps } from "@tanstack/react-router";
import z from "zod";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    search: z.string().optional(),
  }),
  component: App,
});

const postLinks: (LinkProps & { name: string })[] = [
  { name: "Example Post", to: "/post", search: { id: "1" } },
  { name: "Another", to: "/post", search: { id: "2" } },
  { name: "Yet Another", to: "/post", search: { id: "3" } },
  { name: "Another example", to: "/post", search: { id: "4" } },
];

function App() {
  const { search: initialSearch } = Route.useSearch();
  const [search, setSearch] = useState(initialSearch ?? "");
  const navigate = Route.useNavigate();

  useEffect(() => {
    navigate({ search: { search }, replace: true });
  }, [search]);

  useEffect(() => {
    console.log(postLinks);
  }, []);

  return (
    <div className="text-center flex flex-col gap-2 p-6">
      <input
        type="text"
        className="border border-gray-300 rounded-md p-2 max-w-md mx-auto"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex flex-col gap-2">
        {postLinks
          .filter(({ name }) =>
            name.toLowerCase().includes(search.toLowerCase())
          )
          .map(({ name, ...link }) => (
            <Link {...link} className="text-blue-500">
              {name}
            </Link>
          ))}
      </div>
    </div>
  );
}

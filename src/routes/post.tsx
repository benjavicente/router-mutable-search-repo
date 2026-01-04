import { createFileRoute, Link } from "@tanstack/react-router";
import z from "zod";

export const Route = createFileRoute("/post")({
  validateSearch: z.object({
    id: z.string(),
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = Route.useSearch();
  return (
    <div className="text-center flex flex-col gap-2 p-6">
      Hello post {id}!{" "}
      <Link to="/" className="text-blue-500">
        Back to home
      </Link>
    </div>
  );
}

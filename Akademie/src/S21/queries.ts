import { queryOptions } from "@tanstack/react-query";
import { request } from "../api";
import { courseSchema } from "./model";
export const catalog = queryOptions({
  queryKey: ["courses"],
  queryFn: async ({ signal }) =>
    courseSchema.array().parse(await request("courses", undefined, signal)),
});
export const details = (id: string) =>
  queryOptions({
    staleTime: 5000,
    gcTime: 15000,
    queryKey: ["course", id],
    queryFn: async ({ signal }) =>
      courseSchema.parse(
        await request("courses/" + encodeURIComponent(id), undefined, signal),
      ),
  });

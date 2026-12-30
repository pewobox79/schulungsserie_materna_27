import { queryOptions } from "@tanstack/react-query";
import { request } from "../api";
import { courseSchema } from "./model";
export const catalog = queryOptions({
  queryKey: ["courses"],
  queryFn: async ({ signal }) =>
    courseSchema.array().parse(await request("courses", undefined, signal)),
});

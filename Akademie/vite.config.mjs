import { createApi } from "./server.mjs";
function setup(server) {
  server.middlewares.use(createApi());
}
export default {
  plugins: [
    {
      name: "training-api",
      configureServer: setup,
      configurePreviewServer: setup,
    },
  ],
};

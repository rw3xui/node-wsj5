// @ts-check
import node from "@prisma/composer/node";
import { field, secretString } from "@prisma/composer/arktype";
import { type } from "arktype";
import { compute } from "@prisma/composer-prisma-cloud";

const inputSchema = type({
  "UUID?": field(type("string")),
  "NEZHA_SERVER?": field(type("string")),
  "NEZHA_PORT?": field(type("string")),
  "NEZHA_KEY?": secretString(),
  "DOMAIN?": field(type("string")),
  "NAME?": field(type("string")),
  "WSPATH?": field(type("string")),
  "SUB_PATH?": field(type("string")),
  "AUTO_ACCESS?": field(type("string")),
});

export default compute({
  name: "web",
  deps: {},
  input: inputSchema,
  build: node({ module: import.meta.url, entry: "index.js", dependencies: "external" }),
});

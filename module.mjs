// @ts-check
import { appRoot } from "@prisma/composer";
import { variable } from "@prisma/composer-prisma-cloud";
import webService from "./service.mjs";

export default appRoot("node-wsj5", ({ provision }) => {
  const uuid = provision(variable({ name: "UUID" })); // The proxy node's identity used in its links.
  const nezhaServer = provision(variable({ name: "NEZHA_SERVER" })); // The Nezha monitoring server the agent reports to.
  const nezhaPort = provision(variable({ name: "NEZHA_PORT" })); // The Nezha agent's reporting port.
  const nezhaKey = provision(variable.secret({ name: "NEZHA_KEY" })); // The Nezha agent's client secret.
  const domain = provision(variable({ name: "DOMAIN" })); // The domain the node's subscription links advertise.
  const name = provision(variable({ name: "NAME" })); // A prefix for the node's name in subscription links.
  const wsPath = provision(variable({ name: "WSPATH" })); // The WebSocket path the proxy node listens on.
  const subPath = provision(variable({ name: "SUB_PATH" })); // The URL path that serves the subscription.
  const autoAccess = provision(variable({ name: "AUTO_ACCESS" })); // Whether to keep the node awake with automatic visits.

  provision(webService, {
    input: {
      UUID: uuid,
      NEZHA_SERVER: nezhaServer,
      NEZHA_PORT: nezhaPort,
      NEZHA_KEY: nezhaKey,
      DOMAIN: domain,
      NAME: name,
      WSPATH: wsPath,
      SUB_PATH: subPath,
      AUTO_ACCESS: autoAccess,
    },
  });
});

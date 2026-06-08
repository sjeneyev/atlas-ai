/* Development: API base is empty so requests hit /api/* and the dev-server
   proxy (proxy.conf.json) forwards them to the NestJS backend on :3000. */
export const environment = {
  production: false,
  apiBase: '',
};

/* Production: there is no dev proxy on Firebase Hosting, so the client calls
   the deployed Render backend directly.

   👉 Replace this with your Render service URL once it's created
      (https://<your-render-service-name>.onrender.com). */
export const environment = {
  production: true,
  apiBase: 'https://atlas-api.onrender.com',
};

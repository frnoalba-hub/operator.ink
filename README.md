**Welcome to your Base44 project** 

**About**

View and Edit  your app on [Base44.com](http://Base44.com) 

This project contains everything you need to run your app locally.

**Edit the code in your local development environment**

Any change pushed to the repo will also be reflected in the Base44 Builder.

**Prerequisites:** 

1. Clone the repository using the project's Git URL 
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Create an `.env.local` file and set the right environment variables

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url

e.g.
VITE_BASE44_APP_ID=cbef744a8545c389ef439ea6
VITE_BASE44_APP_BASE_URL=https://my-to-do-list-81bfaad7.base44.app
```

Run the app: `npm run dev`

**Publish your changes**

Open [Base44.com](http://Base44.com) and click on Publish.

**Production security checklist**

The production site is Base44-hosted, so `vercel.json` is only used if this repository is deployed through Vercel. Before each Base44 release:

1. In Dashboard → Data → `LeadSubmission` permissions, allow public `Create` for the intake form and restrict `Read`, `Update`, and `Delete` to users whose built-in role is `admin`.
2. In Dashboard → Security → Settings, enable **Prevent Embedding** and **Restrict Browser Features**.
3. Run Base44's Security Scan after any change to forms, entities, authentication, or integrations.
4. Set `TENANT_CONFIG_SERVICE_KEY` as a Base44 secret for authorized server-to-server tenant lookups. Never add this value to `VITE_*`, browser code, logs, or Git.
5. Confirm `/Portal` and `/Leads` return a `noindex` directive from the production host. Both pages also include a meta directive in the application.

**Docs & Support**

Documentation: [https://docs.base44.com/Integrations/Using-GitHub](https://docs.base44.com/Integrations/Using-GitHub)

Support: [https://app.base44.com/support](https://app.base44.com/support)

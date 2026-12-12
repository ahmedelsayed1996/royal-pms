# Royal PMS — Authentication UI patch
Copy src/ into existing project, merge folders and replace matching files. Do not replace package.json. Requires the already installed input, label, checkbox, react-hook-form, zod and resolvers.
Add a commercially licensed hotel photo at public/images/royal-login.webp. Until then the branding panel uses a navy gradient. Reference screenshot is not included as a production asset.
Run npm run build, npm run lint, npm run dev. Test /login in Arabic and English, light and dark, desktop and mobile. Test empty fields, invalid email, wrong credentials, demo autofill and successful navigation. Remember me is disabled until session policy is implemented. No route protection or real authentication in this patch. Never enter real credentials.

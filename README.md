# Wedding Invitation

This invitation is a React app built with Vite. The `index.html` in the repository root loads the TypeScript entry point, so Netlify serves the compiled `dist` directory rather than the source files.

## Local development

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
```

## Netlify deployment

Netlify uses the root `package.json` and `package-lock.json` to install dependencies. The settings in `netlify.toml` run `npm run build` and publish the resulting `dist` directory.

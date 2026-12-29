// Vercel serverless entry point: wraps the bundled Express API.
const mod = require("../artifacts/api-server/dist/vercel.cjs");
const app = mod.default || mod;

module.exports = (req, res) => app(req, res);

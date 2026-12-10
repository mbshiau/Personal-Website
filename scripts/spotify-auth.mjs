// One-time setup: prints the Spotify refresh token that the deploy uses to
// read your top tracks. Run it on your own computer:
//
//   SPOTIFY_CLIENT_ID=51b3bbc6559241b89f0306a8f2fd917f SPOTIFY_CLIENT_SECRET=43fbaeb9ef3444958d32fae9c700e9b0 node scripts/spotify-auth.mjs
//
// Then paste the printed token into GitHub as the SPOTIFY_REFRESH_TOKEN secret.
// Never commit the token or the client secret.
import { createServer } from "node:http";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first (see the comment at the top of this file).");
  process.exit(1);
}

const PORT = 8888;
const redirect = `http://127.0.0.1:${PORT}/callback`;
const state = randomBytes(12).toString("hex");
const authorize =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({ client_id: id, response_type: "code", redirect_uri: redirect, scope: "user-top-read", state });

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirect);
  if (url.pathname !== "/callback") return res.writeHead(404).end();
  const code = url.searchParams.get("code");
  if (!code || url.searchParams.get("state") !== state) {
    res.writeHead(400).end("Authorization failed or was cancelled. You can close this tab.");
    console.error("Authorization failed:", url.searchParams.get("error") ?? "state mismatch");
    return server.close();
  }
  try {
    const r = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirect }),
    });
    const json = await r.json();
    if (!r.ok || !json.refresh_token) throw new Error(JSON.stringify(json));
    res.writeHead(200, { "Content-Type": "text/plain" }).end("Done! Go back to your terminal. You can close this tab.");
    console.log("\nYour refresh token (add it to GitHub as SPOTIFY_REFRESH_TOKEN):\n");
    console.log(json.refresh_token + "\n");
  } catch (err) {
    res.writeHead(500).end("Token exchange failed. Check the terminal.");
    console.error("Token exchange failed:", err.message);
  }
  server.close();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("Opening Spotify in your browser. If it doesn't open, visit:\n\n" + authorize + "\n");
  execFile(process.platform === "darwin" ? "open" : "xdg-open", [authorize], () => {});
});

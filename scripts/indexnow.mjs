// Tells Bing and the other IndexNow engines that the live pages changed. Google does not use it.
// Run after a deployment: node scripts/indexnow.mjs. The key is public by design (public/<key>.txt).
const key = "0d103123860549d742baa638051f531e";
const host = "www.jerfjason.io";
const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]*)/g)].map((m) => m[1]);
if (!urlList.length || urlList.some((u) => new URL(u).host !== host))
  throw new Error("Wrong sitemap");
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${r.status} for ${urlList.length} pages`);
process.exitCode = r.ok ? 0 : 1;

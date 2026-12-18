const html = await Deno.readTextFile("./index.html");
const robots = await Deno.readTextFile("./robots.txt");

Deno.serve((req) => {
  const url = new URL(req.url);
  if (url.pathname === "/robots.txt") {
    return new Response(robots, { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
});

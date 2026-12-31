export async function POST(request) {
  const { id } = await request.json();
  if (typeof id !== "string" || !/^[\w-]{11}$/.test(id)) {
    return Response.json({ error: "A valid YouTube video ID is required" }, { status: 400 });
  }

  const { RAPIDAPI_KEY, RAPIDAPI_HOST, RAPIDAPI_URL } = process.env;
  if (!RAPIDAPI_KEY || !RAPIDAPI_HOST || !RAPIDAPI_URL) {
    return Response.json({ error: "RapidAPI is not configured on the server" }, { status: 500 });
  }

  const url = new URL(RAPIDAPI_URL);
  url.searchParams.set("id", id);
  const response = await fetch(url, {
    headers: {
      "x-rapidapi-key": RAPIDAPI_KEY,
      "x-rapidapi-host": RAPIDAPI_HOST,
    },
  });
  const result = await response.json();

  if (!response.ok) {
    return Response.json({ error: "RapidAPI request failed" }, { status: response.status });
  }

  return Response.json(result);
}

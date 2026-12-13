module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const token = process.env.NOTION_TOKEN;

  if (!token) {
    return res.status(500).json({
      status: "error",
      message: "Notion token not configured"
    });
  }

  try {
    const response = await fetch(
      "https://api.notion.com/v1/users/me",
      {
        headers: {
          "Authorization": "Bearer" + token,
          "Notion-Version": "2025-09-03"
        }
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        status: "error",
        message: "Notion connection failed"
      });
    }

    return res.status(200).json({
      system: "SIDEREAL",
      engine: "EPHEMERIS",
      status: "online",
      notion: "connected"
    });

  } catch {
    return res.status(500).json({
      status: "error",
      message: "Notion connection failed",
notionStatus: response.status
    });
  }
};

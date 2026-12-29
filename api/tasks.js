
export default async function handler(req, res) {
  const API_URL = "https://api.mockapi.com/tasks";
  const API_KEY = process.env.MOCKAPI_API_KEY;
  // get the taskId form the request url to identify a specific task for update or delete operations
  const taskId = req.query.id;

    // Determine the appropriate URL based on the request method and taskId
    let url;

    if (taskId) {
    url = API_URL + "/" + taskId;
    } else {
     url = API_URL;
    }

  try {
    const response = await fetch(url, {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      ...(req.method !== "GET" && {
        body: JSON.stringify(req.body),
      }),
    });

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong while contacting MockAPI",
    });
  }
}

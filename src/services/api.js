const BASE_URL = "http://localhost:8080";

export const executeProblem = async (problemId, data) => {
  const response = await fetch(`${BASE_URL}/api/execute/${problemId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};
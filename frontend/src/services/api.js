const BASE_URL = "http://localhost:8080/api";

export async function fetchAssessment(data) {
  const res = await fetch(`${BASE_URL}/assessment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

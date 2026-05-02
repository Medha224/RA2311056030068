async function sendLog(stack, level, package, message) {
  const response = await fetch("http://20.207.122.201/evaluation-service/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      stack,
      level,
      package,
      message
    })
  });

  const data = await response.json();
  console.log("Response:", data);
  return data;
}


sendLog("backend", "ERROR", "com.example.auth", "User login failed");
document.getElementById("loanForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    occupation: document.getElementById("occupation").value,
    income: document.getElementById("income").value,
    loan: document.getElementById("loan").value
  };

  const response = await fetch("https://YOUR-N8N-WEBHOOK-URL", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  document.getElementById("result").innerHTML = `
    <h3>${result.status}</h3>
    <p>${result.message}</p>
  `;
});
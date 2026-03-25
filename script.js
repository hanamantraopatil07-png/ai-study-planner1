let tasks = [];

function addTask() {
  const subject = document.getElementById("subject").value;
  const hours = document.getElementById("hours").value;

  if (!subject || !hours) {
    alert("Please enter all fields");
    return;
  }

  tasks.push({ subject, hours: parseInt(hours) });
  displayTasks();

  document.getElementById("subject").value = "";
  document.getElementById("hours").value = "";
}

function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, index) => {
    list.innerHTML += `
      <li>
        ${t.subject} - ${t.hours} hrs 
        <button onclick="removeTask(${index})">❌</button>
      </li>
    `;
  });
}

function removeTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

// 🤖 AI Plan Generator
function generatePlan() {
  const output = document.getElementById("aiOutput");

  if (tasks.length === 0) {
    output.innerHTML = "Add tasks first!";
    return;
  }

  let plan = "<h3>Your Smart Study Plan:</h3>";

  tasks.sort((a, b) => b.hours - a.hours);

  tasks.forEach((t, i) => {
    let suggestion = "";

    if (t.hours > 3) {
      suggestion = "Break into multiple sessions with short breaks.";
    } else {
      suggestion = "Complete in one focused session.";
    }

    plan += `
      <p>📘 ${t.subject}: ${t.hours} hrs → ${suggestion}</p>
    `;
  });

  // Extra AI-like suggestion
  plan += "<hr><p>💡 Tip: Study difficult subjects in the morning!</p>";

  output.innerHTML = plan;
}
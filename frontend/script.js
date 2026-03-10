const API_URL = 'http://localhost:5000';

async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    document.getElementById('taskList').innerHTML = tasks.map(t => `<li>${t.text}</li>`).join('');
}

async function addTask() {
    const text = document.getElementById('taskInput').value;
    await fetch(API_URL, { method: 'POST', body: JSON.stringify({ text }) });
    loadTasks();
}

loadTasks();

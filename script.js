let tasks = [];

document.getElementById('btn').addEventListener('click', function () {
  let task = document.getElementById('noteInput').value;

if (task === "") {
   alert('Please add a note');
   return;
  }

  tasks.push(task);
  document.getElementById('noteInput').value = "";
  showTasks();
});

function showTasks() {
    let list = document.getElementById('notesList');
    list.innerHTML = "";

    tasks.forEach(function (task) {
        let li = document.createElement('li');
        li.innerText = task;
        list.appendChild(li);
    });
}

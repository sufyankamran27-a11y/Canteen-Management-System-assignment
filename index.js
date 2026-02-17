

let user = prompt("What is your name?");
alert('your name is ' + user)

let total = 0;

function show() {
  document.getElementById("items").innerHTML =
    "<li>Chips - 10 <button onclick='add(this)'>Add</button></li>" +
    "<li>Pakora - 10 <button onclick='add(this)'>Add</button></li>" +
    "<li>Pastery - 10 <button onclick='add(this)'>Add</button></li>" +
    "<li>Samosa - 10 <button onclick='add(this)'>Add</button></li>" +
    "<li>Patis - 10 <button onclick='add(this)'>Add</button></li>";
}

function add(btn) {
  let text = btn.parentElement.innerText.replace("Add","");

  document.getElementById("cart").innerHTML +=
    "<li>" + text + 
    " <button onclick='del(this)'>X</button></li>";

  total += 10;
  document.getElementById("total").innerHTML = "Total: " + total;
}

function del(btn) {
  btn.parentElement.remove();
  total -= 10;
  document.getElementById("total").innerHTML = "Total: " + total;
}


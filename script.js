let total = 0;

function addItem(){

let item = document.getElementById("item").value;
let price = Number(document.getElementById("price").value);
let qty = Number(document.getElementById("qty").value);

let itemTotal = price * qty;

total += itemTotal;

let row = `
<tr>
<td>${item}</td>
<td>${price}</td>
<td>${qty}</td>
<td>${itemTotal}</td>
</tr>
`;

document.getElementById("list").innerHTML += row;

document.getElementById("grandTotal").innerText =
"Total: " + total;

// clear inputs
document.getElementById("item").value = "";
document.getElementById("price").value = "";
document.getElementById("qty").value = "";

}
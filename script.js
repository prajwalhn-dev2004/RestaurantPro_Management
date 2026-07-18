let createdUsername = "";
let createdPassword = "";

let menuItems = [];

let tables = [];

let orders = [];

let totalSales = 0;



// CREATE ACCOUNT

function registerUser(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "" || password === ""){

        alert("Please Enter Username and Password");

        return;
    }

    createdUsername = username;

    createdPassword = password;

    alert("Account Created Successfully");

    document.getElementById("username").value = "";

    document.getElementById("password").value = "";
}



// LOGIN

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === createdUsername &&
       password === createdPassword){

        document.getElementById("loginPage")
        .classList.add("hidden");

        document.getElementById("dashboard")
        .classList.remove("hidden");
    }
    else{

        alert("Invalid Username or Password");
    }
}



// LOGOUT

function logout(){

    location.reload();
}



// SHOW SECTION

function showSection(sectionId){

    let sections =
    document.querySelectorAll(".section");

    sections.forEach(function(section){

        section.classList.add("hidden");
    });

    document.getElementById(sectionId)
    .classList.remove("hidden");
}



// ADD MENU ITEM

function addMenuItem(){

    let id =
    document.getElementById("itemId").value;

    let name =
    document.getElementById("itemName").value;

    let category =
    document.getElementById("itemCategory").value;

    let price =
    document.getElementById("itemPrice").value;

    let item = {

        id:id,

        name:name,

        category:category,

        price:price
    };

    menuItems.push(item);

    displayMenu();

    alert("Menu Item Added");
}



// DISPLAY MENU

function displayMenu(){

    let body =
    document.getElementById("menuTableBody");

    body.innerHTML = "";

    menuItems.forEach(function(item){

        body.innerHTML += `

        <tr>

            <td>${item.id}</td>

            <td>${item.name}</td>

            <td>${item.category}</td>

            <td>₹ ${item.price}</td>

        </tr>
        `;
    });
}



// ADD TABLE

function addTable(){

    let tableNo =
    document.getElementById("tableNo").value;

    let capacity =
    document.getElementById("capacity").value;

    let table = {

        tableNo:tableNo,

        capacity:capacity,

        status:"Available"
    };

    tables.push(table);

    displayTables();

    alert("Table Added");
}



// DISPLAY TABLES

function displayTables(){

    let body =
    document.getElementById("tableBody");

    body.innerHTML = "";

    tables.forEach(function(table){

        body.innerHTML += `

        <tr>

            <td>${table.tableNo}</td>

            <td>${table.capacity}</td>

            <td>${table.status}</td>

        </tr>
        `;
    });
}



// TAKE ORDER

function takeOrder(){

    let orderId =
    document.getElementById("orderId").value;

    let tableNo =
    document.getElementById("orderTable").value;

    let itemId =
    document.getElementById("orderItemId").value;

    let quantity =
    document.getElementById("quantity").value;

    let item =
    menuItems.find(i => i.id == itemId);

    let table =
    tables.find(t => t.tableNo == tableNo);

    if(!table){

        alert("Table Not Found");

        return;
    }

    if(table.status === "Occupied"){

        alert("Table Already Occupied");

        return;
    }

    let total =
    item.price * quantity;

    let order = {

        orderId:orderId,

        tableNo:tableNo,

        itemName:item.name,

        quantity:quantity,

        total:total
    };

    orders.push(order);

    table.status = "Occupied";

    displayOrders();

    displayTables();

    alert("Order Placed");
}



// DISPLAY ORDERS

function displayOrders(){

    let body =
    document.getElementById("orderBody");

    body.innerHTML = "";

    orders.forEach(function(order){

        body.innerHTML += `

        <tr>

            <td>${order.orderId}</td>

            <td>${order.tableNo}</td>

            <td>${order.itemName}</td>

            <td>${order.quantity}</td>

            <td>₹ ${order.total}</td>

        </tr>
        `;
    });
}



// GENERATE BILL

function generateBill(){

    let orderId =
    document.getElementById("billOrderId").value;

    let order =
    orders.find(o => o.orderId == orderId);

    if(!order){

        alert("Order Not Found");

        return;
    }

    let tax =
    order.total * 0.18;

    let grandTotal =
    Number(order.total) + tax;



    // DAILY SALES

    totalSales += grandTotal;



    // DISPLAY SALES

    document.getElementById("salesAmount")
    .innerText = totalSales.toFixed(2);



    // BILL OUTPUT

    document.getElementById("billOutput")
    .innerHTML = `

    <h3>RestaurantPro Bill</h3>

    <p>Order ID : ${order.orderId}</p>

    <p>Table No : ${order.tableNo}</p>

    <p>Item : ${order.itemName}</p>

    <p>Quantity : ${order.quantity}</p>

    <p>Amount : ₹ ${order.total}</p>

    <p>GST 18% : ₹ ${tax.toFixed(2)}</p>

    <h2>Total : ₹ ${grandTotal.toFixed(2)}</h2>
    `;
}
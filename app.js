console.log("App Start");

let appName = "Mini Dashboard"; 

function showAppName() {
  let version = "1.0"; 
  console.log(appName);
  console.log(version);
}

showAppName();

const transactions = [
  { id: 1, customer: "Andi", total: 200000, status: "paid" },
  { id: 2, customer: "Budi", total: 150000, status: "unpaid" },
  { id: 3, customer: "Citra", total: 300000, status: "paid" },
];

function renderData(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(item => {
    const li = document.createElement("li");
    li.innerText = `${item.customer} - Rp ${item.total} - ${item.status}`;
    list.appendChild(li);
  });
}

// Menghitung total berdasarkan data 
function calculateTotal(data) {
  const total = data.reduce((acc, item) => acc + item.total, 0);
  document.getElementById("total").innerText = "Total: Rp " + total;
}

// Fungsi untuk filter status "paid"
function filterPaid() {
  const paidTransactions = transactions.filter(item => item.status === "paid");
  renderData(paidTransactions);       // Tampilkan list yang sudah difilter
  calculateTotal(paidTransactions);   // Hitung total hanya untuk yang paid
}

// Fungsi untuk filter status "unpaid"
function filterUnpaid() {
  const unpaidTransactions = transactions.filter(item => item.status === "unpaid");
  renderData(unpaidTransactions);     // Tampilkan list yang sudah difilter
  calculateTotal(unpaidTransactions); // Hitung total hanya untuk yang unpaid
}

function fetchTransactions() {
  return new Promise((resolve, reject) => {
    document.getElementById("list").innerHTML = "<li>Loading data...</li>";
    
    setTimeout(() => {
      const success = true;

      if (success) {
        resolve(transactions);
      } else {
        reject("Gagal ambil data");
      }
    }, 1000); 
  });
}

async function loadData() {
  try {
    const data = await fetchTransactions();
    renderData(data);
    calculateTotal(data); // Hitung total untuk semua data saat pertama kali diload
  } catch (error) {
    console.log(error);
    document.getElementById("list").innerHTML = `<li>Error: ${error}</li>`;
  }
}

// ini Event Listeners
document.getElementById("loadBtn").addEventListener("click", loadData);
document.getElementById("filterPaidBtn").addEventListener("click", filterPaid);
document.getElementById("filterUnpaidBtn").addEventListener("click", filterUnpaid); // Event listener tombol baru
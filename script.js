const assetButton = document.getElementById("asset-button");
const debtButton = document.getElementById("debt-button");

let assets = [];
let debts = [];

let totalAssets = 0;
let totalDebts = 0;

function updateNetWorth() {
  const netWorth = totalAssets - totalDebts;

  document.getElementById("net-worth").textContent =
    "Net Worth: $" + netWorth.toLocaleString();
}

function updateTotals() {
  document.getElementById("total-assets").textContent =
    "Total Assets: $" + totalAssets.toLocaleString();

  document.getElementById("total-debts").textContent =
    "Total Debts: $" + totalDebts.toLocaleString();

  updateNetWorth();
}

function addAssetToPage(asset) {
  const assetList = document.getElementById("asset-list");

  const newItem = document.createElement("li");

  newItem.innerHTML =
    asset.name +
    ": $" +
    asset.value.toLocaleString() +
    ' <button class="delete-btn">Delete</button>';

  assetList.appendChild(newItem);

  const deleteButton = newItem.querySelector(".delete-btn");

  deleteButton.addEventListener("click", function () {
    newItem.remove();

    totalAssets = totalAssets - asset.value;

    assets = assets.filter(function (a) {
      return a !== asset;
    });

    localStorage.setItem("assets", JSON.stringify(assets));

    updateTotals();
  });
}

function addDebtToPage(debt) {
  const debtList = document.getElementById("debt-list");

  const newItem = document.createElement("li");

  newItem.innerHTML =
    debt.name +
    ": $" +
    debt.value.toLocaleString() +
    ' <button class="delete-btn">Delete</button>';

  debtList.appendChild(newItem);

  const deleteButton = newItem.querySelector(".delete-btn");

  deleteButton.addEventListener("click", function () {
    newItem.remove();

    totalDebts = totalDebts - debt.value;

    debts = debts.filter(function (d) {
      return d !== debt;
    });

    localStorage.setItem("debts", JSON.stringify(debts));

    updateTotals();
  });
}

assetButton.addEventListener("click", function () {
  const assetName = document.getElementById("asset-name").value;

  const assetValue = Number(
    document.getElementById("asset-value").value
  );

  const asset = {
    name: assetName,
    value: assetValue
  };

  assets.push(asset);

  localStorage.setItem("assets", JSON.stringify(assets));

  totalAssets = totalAssets + assetValue;

  addAssetToPage(asset);

  updateTotals();

  document.getElementById("asset-name").value = "";
  document.getElementById("asset-value").value = "";
});

debtButton.addEventListener("click", function () {
  const debtName = document.getElementById("debt-name").value;

  const debtValue = Number(
    document.getElementById("debt-value").value
  );

  const debt = {
    name: debtName,
    value: debtValue
  };

  debts.push(debt);

  localStorage.setItem("debts", JSON.stringify(debts));

  totalDebts = totalDebts + debtValue;

  addDebtToPage(debt);

  updateTotals();

  document.getElementById("debt-name").value = "";
  document.getElementById("debt-value").value = "";
});

function loadSavedData() {
  assets = JSON.parse(localStorage.getItem("assets")) || [];

  debts = JSON.parse(localStorage.getItem("debts")) || [];

  assets.forEach(function (asset) {
    totalAssets = totalAssets + asset.value;

    addAssetToPage(asset);
  });

  debts.forEach(function (debt) {
    totalDebts = totalDebts + debt.value;

    addDebtToPage(debt);
  });

  updateTotals();
}

loadSavedData();

const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");
});
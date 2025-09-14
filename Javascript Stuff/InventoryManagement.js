let inventory = [];

function findProductIndex(prodName) {
    const lcprodName = prodName.toLowerCase();
    for (let i = 0; i < inventory.length; i++) {
        const currProd = inventory[i];
        const lccurrProd = currProd.name.toLowerCase();
        if (lccurrProd == lcprodName) {
            return i;
        }
    }
    return -1;
}

function addProduct(prodObj) {
    prodObj.name = prodObj.name.toLowerCase();
    const prodName = prodObj.name;
    for (const currProd of inventory) {
        const currProdName = currProd.name.toLowerCase();
        if (currProdName != prodName) {
            continue
        }
        currProd.quantity += prodObj.quantity;
        console.log(`${prodName} quantity updated`);
        return;
    }

    inventory.push(prodObj);
    console.log(`${prodName} added to inventory`);
}

function removeProduct(prodName, qty) {
    const lcprodName = prodName.toLowerCase();
    for (const i in inventory) {
        const currProd = inventory[i];
        const lcCurrProdName = currProd.name.toLowerCase();
        let currProdQty = currProd.quantity;
        if (lcCurrProdName == lcprodName) {
            currProdQty -= qty;
            if (currProdQty == 0) {
                inventory.splice(i, 1);
            } else if (currProdQty < 0){
                console.log(`Not enough ${lcprodName} available, remaining pieces: ${currProd.quantity}`);
                return;
            } else {
                currProd.quantity = currProdQty;
                console.log(`Remaining ${lcprodName} pieces: ${currProd.quantity}`);
                return;
            }
        }
    }
    console.log(`${lcprodName} not found`);
}

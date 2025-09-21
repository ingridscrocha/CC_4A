const products = [
  { name: "Laptop", category: "electronics", price: 1200, inventory: 5 },
  { name: "Jeans", category: "apparel",     price: 60,   inventory: 20 },
  { name: "Bananas", category: "groceries",   price: 2.5,  inventory: 100 },
  { name: "Detergent", category: "household",   price: 12,   inventory: 30 },
  { name: "Cellphone", category: "electronics",  price: 1000, inventory: 50 }
];

for (const p of products) {
    let discount =0;

    switch (p.category){
        case "electronics":
            discount =0.20;
            break;
        case "apparel":
            discount= 0.15;
            break;
        case "groceries":
        case "household":
            discount= 0.10;
            break;
        default:
            discount=0;
    }
    const finalPrice= Number((p.price*(1-discount)).toFixed(2));
    console.log(p.name+"->$"+finalPrice);
}

let customerType= "student";

for (const p of products) {
    let discount=0;

    switch (p.category){
        case "electronics": discount= 0.20; break;
        case "apparel": discount= 0.15; break;
        case "groceries":
        case "household": discount= 0.10; break;
    }
    let finalPrice= p.price *(1-discount);
    if (customerType == "student"){
        finalPrice *= 0.95;
    } else if (customerType== "senior"){
        finalPrice *= 0.93;
    }
    finalPrice = Number (finalPrice.toFixed(2));
    console.log(p.name+"->$"+finalPrice)

}

for (let customer=1; customer <= 3; customer ++){
    let total =0;

    for (const p of products){
        if (p. inventory > 0){
            let price =p.price;
            if (p.category=="electronics")price *= 0.8; 
            else if (p.category=="apparel")price *= 0.85;
            else if (p.category=="groceries" || p.category=="household") price *=0.9;

        if (customerType === "student") price *= 0.95;
        else if (customerType==="senior") price *=0.93; 

        total +- price;
        p.inventory-= 1;
        }
    }
    console.log("Customer" + customer+ "total: $"+ total.toFixed(2));
}

let sampleProduct= products[0];
for (let key in sampleProduct){
    console.log(key+":"+sampleProduct[key]);
}

for (const p of products){
    for (const [key,value] of Object.entries(p)){
        console.log(key+":"+value);
    }
    console.log("-------")
}
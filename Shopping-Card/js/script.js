let heart_btn = document.getElementsByClassName("fa-heart")
let plus_btn = document.getElementsByClassName("fa-plus-circle")
let minus_btn = document.getElementsByClassName("fa-minus_circle")
let quantity = document.getElementsByClassName("quantity")
let unit_price = document.getElementsByClassName("unit_price")
for (let i = 0; heart_btn.length;i++){
    // heart button click
    heart_btn[i].addEventListener("click", function(){
        if (heart_btn[i].style.color == "red"){
            heart_btn[i].style.color = "black";
        }
        else {
            heart_btn[i].style.color = "red";
        }
    });
// plus button click
plus_btn[i].addEventListener("click",function(){
    quantity[i].textContent = Number(quantity[i].textContent)
    total_price.textContent = Number(total_price.textContent) + Number(unit_price.Content)
});
minus_btn[i].addEventListener("click",function(){
    quantity[i].textContent = Number(quantity[i].textContent)
    total_price.textContent = Number(total_price.textContent) - Number(unit_price.Content)
});
}

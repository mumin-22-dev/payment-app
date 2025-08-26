
const validPin = 1234 ;
const transactionData = [];

// add money feature

document.getElementById("add-money-btn").addEventListener("click", function(e){
    e.preventDefault()

    const Bank = document.getElementById("bank").value ;
    const accountNumber = document.getElementById("account-number").value;
    const amount = parseInt(document.getElementById("add-amount").value);
    const pin = parseInt(document.getElementById("add-pin").value);

    
    const availableBalence = parseInt(document.getElementById("available-balence").innerText );


    if(accountNumber.length < 11){
        alert("please provide valid an account number");
        return;
    }

    if(pin !== validPin){
        alert("please provide a valid pin");
        return;
    }

    
    const totalNewAvailableBclence = amount + availableBalence ;
    document.getElementById("available-balence").
    innerText = totalNewAvailableBclence ;


    const data ={
        name:"Add Money",
        Today: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    

})

// cash out feature
document.getElementById("withdraw-btn").addEventListener("click", function(e){
    e.preventDefault();

    const amount = parseInt(document.getElementById ("withdraw-amount").value);
    const availableBalence = parseInt(document.getElementById("available-balence").innerText );
    const agentNumber = document.getElementById("agent-number").value;
    const pin = parseInt(document.getElementById("withdraw-pin").value);


    if(agentNumber.length < 11){
        alert("please provide a valid number");
        return;
    }

    if(pin !== validPin){
        alert("please provide a valid pin");
        return;
    }

   
    const totalNewAvailableBclence = availableBalence - amount ;
    document.getElementById("available-balence").
    innerText = totalNewAvailableBclence ;


    const data ={
        name:"Cash Out",
        Today: new Date().toLocaleTimeString()

    }
   
    transactionData.push(data)
    

})




// transaction feature----

// document.getElementById("transactions-parent").addEventListener("click", function(e){
//     e.preventDefault()
    
//     const transactionContainer = document.getElementById("transaction-container")

//     for( const data of transactionData){
//         const div = document.createElement("div")
        
//     }
       

// })
document.getElementById("transactions-parent").addEventListener("click",function(e){
    e.preventDefault()
    const transactionContainer = document.getElementById("transaction-container")
    transactionContainer.innerText = ""

    for(const data of transactionData){
        const div = document.createElement("div")
        div.innerHTML=`
        <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/wallet1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1 class="text-xl font-semibold">${data.name}</h1>
                    <p class="text-xs font-semibold text-gray-500">${data.Today}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `

        transactionContainer.appendChild(div)


    }
})



// toggling feature with reuseable code----


document.getElementById("add-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    }
    document.getElementById("add-money-parent").style.display = "block";
})


document.getElementById("cash-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    } 
    document.getElementById("cash-out-parent").style.display = "block";
   
})
document.getElementById("tranfer-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    } 
    document.getElementById("transfer-money-parent").style.display = "block";
   
})
document.getElementById("bonus-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    } 
    document.getElementById("get-bonus-parent").style.display = "block";
   
})
document.getElementById("pay-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    } 
    document.getElementById("pay-bill-parent").style.display = "block";
   
})
document.getElementById("transaction-btn").addEventListener("click", function(){
    const forms = document.getElementsByClassName("form");
    for(const form of forms){
        form.style.display = "none"
    } 
    document.getElementById("transactions-parent").style.display = "block";
   
})
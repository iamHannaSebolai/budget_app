// --- Declare the variables ---
// total income 
var income = 0;
// total expense
var expense =0;
// net income 
var net_income =income - expense;

const itemInput = document.getElementById("item");
const amountInput = document.getElementById("amount");
const output = document.getElementById("display");
const displayButt = document.getElementById("displayButton");
        
// --- Function ---
function disValue(){
    const category = document.getElementById("category").value;
    const item = itemInput.value;
    const amount = amountInput.value;
    const amount1 = parseInt(amount);
    //const selectedValue = this.value; 

    // create elements to display the information
    const itemPara = document.createElement('p');
    itemPara.textContent = `Item: ${item}`;

    const amountPara = document.createElement('p');
    amountPara.textContent = `Amount:${amount}`
            
    if(category =='Income'){
        income +=amount1;
        net_income = income - expense ;
        amountPara.style.color = "green";
        }
    else if(category =='Expenses'){
        expense +=amount1;
        net_income= income - expense;
        amountPara.style.color ='red';
        }
    //add new items 
    output.appendChild(itemPara);
    output.appendChild(amountPara);
    document.getElementById('income').innerHTML = income;
    document.getElementById('expense').innerHTML = expense;
    document.getElementById('net_income').innerHTML = net_income;

    document.addEventListener('DOMContentLoaded',disValue);

    //Console.log(selectedValue)
    }
disValue()        
        
       
        


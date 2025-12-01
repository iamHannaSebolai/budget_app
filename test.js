//-------***** Display information ******------- // 

// === Declare variables === //
const itemInput = document.getElementById("item");
const amountInput = document.getElementById("amount");
//const category = document.getElementById("category").value;
//const cat = document.querySelectorAll('#category');
const output = document.getElementById("display");
const displayButt = document.getElementById("displayButton");
//const incomeInput = document.getElementById('income');
//const expenseInput = document.getElementById('expense');
//const net_incomeInput = document.getElementById('net_income');        
var income=0;
var expense=0;
var net_income= income - expense;

/*
const item = document.getElementById('item');
const amount = document.getElementById('amount');
//const category = document.getElementById('category');
//const ouput = document.getElementById('display')
const result = '';*/
function disValue(){
    const category = document.getElementById("category").value;
    const item = itemInput.value;
    const amount = amountInput.value;
    const amount1 = parseInt(amount);
    //const selectedValue = this.value; 

    // create elements to display the information
    //const itemPara = document.createElement('p');
    //itemPara.textContent = `Item: ${item}`;

    const amountPara = document.createElement('p');
    amountPara.textContent = `Amount:${amount}`
       
    //const expensePara = document.createElement('p');
    //expensePara.textContent =expense;

   // const incomePara = document.createElement('p');
    //incomePara.textContent = income;

    //const netPara = document.createElement('p');

    if(category =='Income'){
        income +=amount1;
        net_income = income - expense ;
        //amountPara.style.color = "green";
        }
    else if(category =='Expenses'){
        expense +=amount1;
        net_income= income - expense;
        //amountPara.style.color ='red';
        }

    
    
    //add new items 
    //incomeInput.appendChild(incomePara);
    //expenseInput.appendChild(expensePara);
    document.getElementById('income').innerHTML = income;
    document.getElementById('expense').innerHTML = expense;
    document.getElementById('net_income').innerHTML = net_income;
    //net_incomeInput.appendChild(netPara);
    document.addEventListener('DOMContentLoaded',disValue);

    //Console.log(selectedValue)
}
disValue()





/*
const mySelect = document.getElementById('category');
const resultParagraph = document.getElementById('display');

mySelect.addEventListener('change', function() {

    const selectedValue = this.value; // Get the value of the selected option

    if (selectedValue === 'Income') {
        
    resultParagraph.textContent = 'You chose Option 1.';
      } 
    
    else {
        resultParagraph.textContent = 'Please select an option.';
      }
    });*/

/*
const selectElement = document.getElementById('category'); 
const allOptions = selectElement.options;
for (let i = 0; i < allOptions.length; i++) {
    const option = allOptions[i];
    const value = option.value; // The value attribute of the option
    const text = option.text;   // The visible text of the option
    const selected = option.selected; // Boolean: true if selected, false otherwise
        // You can access other properties like 'disabled', 'label', etc.
    }
        const selectedOption = selectElement.options[selectElement.selectedIndex];
        const selectedValue = selectedOption.value;
        const selectedText = selectedOption.text;
        const selectedOptions = selectElement.selectedOptions;
        const selectedValues = Array.from(selectedOptions).map(option => option.value);
        const selectedTexts = Array.from(selectedOptions).map(option => option.text);
console.log(option)*/
//const options = category.options;
// === Create function === //
/*
function DisInfo(){
    for (let i = 0; i < options.length; i++) {
        const option = category.options[i];
        const optionValue = option.value;
        const optionText = option.textContent;
        console.log(optionText);
}
}*/
// ------------------------------------------------------//
//console.log(selectedValue)

/*Array.from(document.querySelector("#category").options).forEach(function(option_element) {
    let option_text = option_element.text;
    let option_value = option_element.value;
    //let is_option_selected = option_element.selected;

    //console.log(option_text);
    //console.log('Option Value : ' + option_value);
    
    //console.log(option_text)
    //console.log("\n\r");
    //const Category_opt = Array.from(option_text);
    //console.log(Category_opt)
    });

//console.log(option_text)

function DisInfo(){
    */

//DisInfo()
/*
 if(option_text =='Income'){
        result+= "p" + "item:" + item +"/p"
        result+= "p" + "amount:" + amount +"/p"
        result.style.color = 'green';
    }

    else if(option_text =='Expenses'){
        result+= "p" + "item:" + item +"/p"
        result+= "p" + "amount:" + amount +"/p"
        result.style.color = 'red';
    }
    document.getElementById('display').innerHTML = result;*/ 
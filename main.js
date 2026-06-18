 let buttons = document.querySelector(".table-btns")
  let calculation = document.getElementById("calculate")
  let calResult = document.getElementById('result')

  function btns(event){

    if(event.target.tagName !== 'BUTTON') return;
    calculation.style.display = "block"
    let value = event.target.innerText;
    if(value == 'c'){

      calculation.innerText = "";
      calResult.innerText = "";

    }
    else if(value == '='){
      calResult.style.display = "block";



      try{
        let expression = calculation.innerText.replace(/x/g, '*').replace(/➗/g, '/');
        calResult.innerText = eval(expression);

      }catch(error){

        calculation.innerText = "Error"
      }
    }
    else{

      calculation.innerText  += value;
    }
    
    }
       console.log("working")
         
       

       
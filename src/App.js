// Task for sir given
//current bill calculation
function App()
{
  var unit=410
  return(<>
  <center>
    <h1>Electricity bill</h1>
    <h2>{(unit<=100 && "Rs.0")||
    (unit>=101 && unit<=125 && "Rs.50")||
    (unit>=126 && unit<=200 && "Rs."+(unit-100)*2)||
    (unit>=201 && unit<=300 && "Rs."+(200+(unit-200)*3)) ||
    (unit>=301 && unit<=400 && "Rs."+(500+(unit-300)*4)) ||
    "₹"+(900+(unit-400)*5)
    }
  </h2>
  </center>
  </>)
}
export default App
//simple if else if statement
// function App()
// {
//   var avg=85
//   return(<>
//   <h1>Simple if else if statement </h1>
//   <h2>{(avg>=85 && "Outstanding Bro Good luck")||(avg>=75 && "Excellent")||(avg>=65 && "very good")||(avg>=50 && "Good")||"Fair"}</h2>
//   </>)
// }
// export default App

//Eligible for vote 
// function App()
// {
//   var age=1
//   return(<>
//   <h1>Eligible for Vote</h1>
//   <h2>{age>18 && "Eligible for Vote" || "Not Eligible for Vote"}</h2>
//   </>)
// }
// export default App
//loop year
// function App()
// {
//   var year=2026
//   return(<>
//   <h1>find out the leep year</h1>
//   <h2>{year%4==0 && "leep year" || "Not leep year"}</h2>
//   </>)
// }
// export default App

//positive or Negative
// function App()
// {
//   var num=55
//   return(<>
//   <h1>+ve or -ve</h1>
//   <h2>{num>0?"Possitive":num<0?"Negative":"Zero"}</h2>
//   </>)
// }
// export default App

//even or odd
// function App()
// {
//   var num=40
//   return(<>
//   <h1>odd or even </h1>
//   <h2>{num%2==0 && "even" || "odd"}</h2>
//   </>)
// } 
// export default App

//simple if 
// function App()
// {
//   var mark=40
//   return(<>
//     <h1>react simple if statement </h1>
//     <h2>{(mark>34 && "pass") ||"Fail"}</h2>
//     </>)
// }
// export default App

//var funcition
// function App()
// {
//   if(true)
//   {
//     var v=100
//     let l=200
//     const c=300

//   }
//   return(
//     <>
//     <h1>Variable : global:{v}</h1>
//     <h2>does not work on let and const because there is local</h2>
//     </>
//   )
// }
// export default App

// functionApp()
// {
//   let myfun=()=>{
//     document.getElementById("res").innerHTML="congrats";
//   }
   
//   return(<>
//   <h2>Arrow function without parameter</h2>
//   <h3>Note : onClink C must be caps Don't use double qutoes in calling function Dont use paranthesis  when without passing args</h3>
//     <button onClick={myfun}>Clickme</button>
//     <div id="res"></div>
  
//   </>)
// }
// export default App


// import myimg from'./images/images (1).jpeg'
// function App()
// {
//   return(
//     <>
//     <center>
//     <h2>image demo using path as expression</h2>
//     <img src={myimg}width='75%' height='auto' alt='path is wrong'></img>
//     </center>
//     </>
//   )
// }
// export default App


// function App()
// {
//   var a=1200
//   var b=2000
//   var c=4000
//   return(
//     <>
//     <h2>Among three Number</h2>
//     <h1>Biggest Number :{(a>b && a>c)?a:(b>c)?b:c}</h1>
//     </>
//   )
// }
// export default App


// function App()
// {
//   var a=800
//   var b=400
//   return(
//     <>
//     <h2>Biggest Among 2 No's Using conditional or ternaray operator</h2>
//     <h1>Biggest Number :{a>b?a:b}</h1>
//     </>
//   )
// }
// export default App

// function App(){
//   //javascript learned code
//   var a=10
//   var b=20
//   var c="Demon King"
//   return(
//     <>
//     <h1>total : {a+b}</h1>
//     <marquee bgcolor='yellow'><font size='7'>{c}</font></marquee>
//     </>
//   )
// }
// export default App

// import React from "react";
// class App extends React.Component
// {
//   render()
//   {
//     return(
//       <div>
//       <h1>This is called React</h1>
//       <h1>Hey who are you</h1>
      
//       </div>)
//   }
// }
// export default App
/*
function App()
{
  return(
    <div>
    <h1>Welcome to Soul socity</h1>
    <h1>Yokuso vathasino Soul socity</h1>
    <h1>Welcome to Soul socity</h1>

    </div>
  )
}
export default App
/*
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/

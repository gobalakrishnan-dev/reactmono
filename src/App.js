// import { aadhar, accno, name, place } from "./Componenet/commen"
// import Gobal from "./Componenet/Gobal"


// function App(){
//   return(
//     <>
//     <Gobal/>
//     <h1>This is default Componenet</h1>
//     <h1>Name:{name}</h1>
//     <h1>Place:{place}</h1>
//     <h1>AAdhar no:{aadhar}</h1>
//     <h1>Account no:{accno}</h1>

//     </>
//   )
// }
// export default App


// function App(props)
// {
//   var a=props.data.rno
//   var b=props.data.sname
//   var c=props.data.issingle
//   var d=props.data.mark
//   var e=props.data.hobbies
  
//   return(
//     <>
//     <h3>Type of rno:{typeof(a)}</h3>
//     <h3>Type of sname:{typeof(b)}</h3>
//     <h3>Type of married satus:{typeof(c)}</h3>
//     <h3>Type of mark:{typeof(d)}</h3>
//     <h3>{Array.isArray(d)?"it is Array":"It is Object"}</h3>
//     <h3>{Array.isArray(e)?"it is Array":"It is Object"}</h3>
    
//     </>
//   )
// }
// export default App



// Props in Functional Component
import React from 'react';
import parse from 'html-react-parser';
class App extends React.Component
{
  constructor(props)
  {
  var ans=""
  super(props)
  for(var s in props.data)
     {
       ans=ans+`${s} = ${props.data[s]}<br></br>`
       console.log(s)
     }
     this.state={
      res:ans
     }
  }
  render()
  {
  return(
    <>
     <h1>Combine react state + props</h1>
     {parse(this.state.res)}
     <div id="res"></div>
    </>
  )
}
}
export default App


//Props in Class Component

// import React from "react";
// import parse from "html-react-parser";
// class App extends React.Component
// {
//   constructor(props)
//   {
//     var ans=""
//     super(props)
//     for(var s in props.data)
//     {
//       ans=ans+<li>${s} = ${props.data[s]}</li>
//       console.log(s)
//     }
//     var h="<ol type=I>"
//     this.state={
//       res:h+ans
//       studentrollno:this.props.data.rno,
//        studentname:this.props.data.sname,
//        studentmark:this.props.data.mark,
//        studentrank:this.props.data.rank,
//        studentgrade:this.props.data.grade,
//        studentlocation:this.props.data.location,
//        studentsingle:this.props.data.issingle
//     }
//   }
//   render()
//   {
//     return(
//       <>
//       <h1>Combine React state + props</h1>
//       {parse(this.state.res)}
//       <div id="res"></div>
      
//       <h1>Combine React state + props</h1>
//       <h2>Student Roll no: {this.state.studentrollno}</h2>
//       <h2>Student Name: {this.state.studentname}</h2>
//       <h2>student Mark: {this.state.studentmark}</h2>
//       <h2>student Rank: {this.state.studentrank}</h2>
//       <h2>student Grade: {this.state.studentgrade}</h2>
//       <h2>student Location: {this.state.studentlocation}</h2>
//       <h2>student single: {this.state.studentsingle?"yes":"no"}</h2>
//       </>
//     )
//   }
// }
// export default App



// import React from "react";
// class App extends React.Component
// {
//   constructor()
//   {
//     super()
//     this.state={
//       sno:101,
//       sname:"Gobal",
//       marks:[99,45,55,66,88]
//     }

//   }
//   show=()=>{
//     this.setState({sname:"Gobal S"})
//   }
//   disp=()=>{
//     this.setState({marks:[95,99,78,97,100]})
//   }
//   disp1=()=>{
//     const newmark=[...this.state.marks]
//     newmark[2]=88
//     this.setState({marks:newmark})
//   }
//   render()
//   {
//     return(
//       <>
//       <h1>This is a class Component</h1>
//       <h2>Serial Number:{this.state.sno}</h2>
//       <h2>Student Name:{this.state.sname}</h2>
//       <h2>Mark:{this.state.marks}</h2>
//       <h2>{this.state.marks.map((v,index)=><>Mark {index+1}= {v}<br></br></>)}</h2>
//       <button onClick={this.show}>Update name</button>
//       <button onClick={this.disp}>Update All Marks</button>
//       <button onClick={this.disp1}>Update single Mark</button>
//       </>
//     )
//   }
// }
// export default App






//<h1>Ascending Order</h1>
//     <div style={{display:"none"}}>{order.sort((x,y)=>(x-y))}</div>
//     {order.map((item)=><>{item} </>)}

//     <h1>Descending Order</h1>
//     <div style={{display:"none"}}>{order.sort((x,y)=>(y-x))}</div>
//     {order.map((item)=><>{item} </>)}
    
//     <h1>Adding Element in an Array</h1>
//     <div style={{display:"none"}}>{order.push(989)}</div>
//     {order.map((item)=><>{item} </>)}

//     <h1>Remove Last Element in an Array</h1>
//     <div style={{display:"none"}}>{order.pop()}</div>
//     <div style={{display:"none"}}>{order.pop()}</div>
//     <div style={{display:"none"}}>{order.pop()}</div>
//     {order.map((item)=><>{item} </>)}

//     <h1>Remove last comma or plus or any char</h1>
//     <div style={{display:"none"}}>
//     {order.map((item)=><>{fans=fans+item+","} </>)}</div>
//     {fans.slice(0,-1)}
//     </>


//react looping map method
// function App()
// {
//   var arr=[11,22,33,44,55,66,77,88,99]
//   var s=0
//   var ma=arr[6]
//   return(
//     <>
//     <h1>React loop map method</h1>
//     <h2>Old model</h2>    
//     {arr[0]}
//     {arr[1]}
//     {arr[2]}
//     {arr[3]}
//     {arr[4]}
//     {arr[5]}
//     {arr[6]}
//     {arr[7]}
//     {arr[8]}
//     <h2>New model map (loop)</h2>           
//     {arr.map((v)=><>{v}<br></br></>)}
//     <h2>New model Map(loop)</h2>
//     <ol type="I">
//       {arr.map((v)=><li>{v}</li>)}
//     </ol>
//     <h2>Task : Sum of Array</h2>
//     <div style={{display:"none"}}>
//       {arr.map((item)=><>{s=s+item}<br></br></>)}
//     </div>
//     <h3>Sum of Array:{s}</h3>

//     <h2>Max of Array:{ma}</h2>

//     </>
//   )
// }
// export default App

//Spread Operator la variable assisgn pandrathu

// function App()
// {
//   var arr=[11,22,33,44,55,66]
//   var [v1,v2,...v3]=arr
//   return(<>
//   <h2>Spread operator</h2>
//   <h3>index 0:{v1}</h3>
//   <h3>index 1:{v2}</h3>
//   <h3>index 6:{v3}</h3>

//   </>)
// }
// export default App

// Nested if
// function App()
// {
//   var res="pass"
//   var avg=85
//   return(<>
//   <h2>
//     {
//       (res==="pass" &&
//         ((avg>=85 && "outstanding") ||
//       (avg>=75 && "Excellent") ||
//     (avg>=65 && "very Good") ||
//   (avg>=50 && "good") ||
// "fair"))|| "No grade because Fail"}

//   </h2>
//   </>)
// }
// export default App

// Task for sir given
//current bill calculation
// function App()
// {
//   var unit=410
//   return(<>
//   <center>
//     <h1>Electricity bill</h1>
//     <h2>{(unit<=100 && "Rs.0")||
//     (unit>=101 && unit<=125 && "Rs.50")||
//     (unit>=126 && unit<=200 && "Rs."+(unit-100)*2)||
//     (unit>=201 && unit<=300 && "Rs."+(200+(unit-200)*3)) ||
//     (unit>=301 && unit<=400 && "Rs."+(500+(unit-300)*4)) ||
//     "₹"+(900+(unit-400)*5)
//     }
//   </h2>
//   </center>
//   </>)
// }
// export default App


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

// function App()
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


// import AddUser from './AddUser';
// import './App.css';
// import DisplayUser from './DisplayUser';
// import { useState } from "react"

// function App() {
//   const [user,setUser] =useState();
//   return (
//     <div>
//       <AddUser setUser={setUser} />
//       <DisplayUser user={user} />
//     </div>
//   );
// }

// export default App;

//..................................updating objects in state .................


// import { useState } from 'react';
// import './App.css';


// function App() {
//  const [data,setData] =useState({
//   name:'naresh',
//   address:{
//     city:'jaipur',
//     country:'india'
//   }
//  })

//  const handleName = (val) => {
//   data.name=val

//   setData({ ...data })
//  }
  

//   return (
//     <div>
//       <h2>updating objects in state</h2>
     
//       <input type='text' onChange={(event)=> handleName(event.target.value)} placeholder='Enter your name' />
//       <h2>Name: {data.name}</h2>
//       <h2>City: {data.address.city}</h2>
//       <h2>Country: {data.address.country}</h2>

//     </div>
//   );
// }

// export default App;

//.................................updating nested object in state...................



// import { useState } from 'react';
// import './App.css';


// function App() {
//  const [data,setData] =useState({
//   name:'naresh',
//   address:{
//     city:'jaipur',
//     country:'india'
//   }
//  })

//  const handleName = (val) => {
//    data.name = val
//    setData({...data})
//  }

//  const handleCity = (city) => {
//    data.address.city = city
//    setData({...data,address:{...data.address,city}})
//  }

//  const handleCountry = (country) => {
//   data.address.country= country
//   setData({...data,address:{...data.address,country}})
//  }

//   return (
//     <div>
//       <h2>updating nested objects in state</h2>
//       <input type='text' onChange={(event)=> handleName(event.target.value)} placeholder='Enter your name' />
//       <input type='text' onChange={(event)=> handleCity(event.target.value)} placeholder='Enter your city' />
//       <input type='text' onChange={(event)=> handleCountry(event.target.value)} placeholder='Enter your country' />
//       <h2>Name:{data.name}</h2>
//        <h2>City:{data.address.city}</h2>
//         <h2>Country:{data.address.country}</h2>
     
//     </div>
//   );
// }

// export default App;

//.............................updating array in state...............


// import { useState } from 'react';
// import './App.css';


// function App() {
//  const [data,setData] =useState([
//   'naresh','kumar','peter'
//  ])

//  const handleUser = (name) => {
//   data[data.length-1]=name
//   setData([...data])
//  }
    
//   return (
//     <div>
//       <h2>updating array in state</h2>
//       <input type='text' placeholder='Enter last name' 
//       onChange={(event)=> handleUser(event.target.value)} />
//       {
//          data.map((item,index)=> (
//           <h3 key={index}>{item}</h3>
//          ))
//       }
     
//     </div>
//   );
// }

// export default App;

//...............................updating array of object in state...............



import { useState } from 'react';
import './App.css';


function App() {


 const [dataDetails,setDataDetails]=useState([
  {name:'anil',age:'31'},
  {name:'bhanu',age:'30'},
  {name:'chintu',age:'34'},
 ])

 const handleAge = (age) => {
   dataDetails[dataDetails.length-1].age=age
   setDataDetails([...dataDetails])
 }

 
    
  return (
    <div>
      <h2>updating array of object in state</h2>
       <input type='text' placeholder='Enter last name' 
      onChange={(event)=> handleAge(event.target.value)} />
      {
        dataDetails.map((item,index)=> (
          <h4 key={index}>{item.name},{item.age}</h4>
        ))
      }
     
    </div>
  );
}

export default App;
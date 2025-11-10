import { useEffect, useState } from "react";
import CardProduct from "./CardProduct";

const HomePage = () => {
  const [qData, setQData] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products").
      then(response => response.json()).
      then(data=>setQData(data.products))
       
  }, []);
  console.log(qData);
  return (
    <div className="container d-flex flex-column justify-content-center">
      <h2>Select your item</h2>
      <div className="row ">
      {qData.map((row) => (
        <div key={row.id} className="col-md-4 mb-2" >
          <CardProduct
            id={row.id}
            title={row.title}
            price={row.price}
            discount={row.discountPercentage}
            rating={row.rating}
            image={row.images[0]}
          />
         
        </div>
      )        
        )}
     </div>
     </div>
  );
};

export default HomePage;

// import React, { useEffect } from 'react'

// const HomePage = () => {
//   const [users, setUsers] = useState([]);
//   const [formData, setFormData] = useState({
//     id: "",
//     name: "",
//     email: ""
//   });
//   const addForm = (e) => {
//   setFormData({...formData,[e.target.name]: e.target.value})
//   }
//   const addUser = () => {
//     fetch("http://localhost:5000/users", {
//       method: "POST",
//       headers: {'Content-Type':'application/json'},
//       body: JSON.stringify({formData})
//     }).
//     then(response => response.json()).
//     then(data => alert(JSON.stringify(data))).
//     catch(error=>console.log(error));
//   }
//   useEffect(()=>
//   {
//    fetch.("http://localhost:5000/users").
//    then(response => response.json()).
//    then(data => setUsers(data)).
//    catch(error => console.log(error));
//   },[]);
//   return (
//     <div>
//       <form>
//        <input type="text"
//        value={formData.id}
//        onChange={addForm}
//       placeholder='Enter id'
//       className='m-2'
//       >
//          <input type="text"
//        value={formData.name}
//        onChange={addForm}
//       placeholder='Enter name'
//       className='m-2'
//       >

//            <input type="text"
//        value={formData.email}
//        onChange={addForm}
//       placeholder='Enter id'
//       className='m-2'>

//       </input>
//       <button className='btn btn-warning' onClick={addUser}>Add user</button>
//       </form>
//       <h2>User Info:</h2>
//       <h2>{JSON.stringify(users)}</h2>
//     </div>
//   );
// };

// export default HomePage;
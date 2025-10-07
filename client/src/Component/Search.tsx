import React from "react";
import axios from "axios";
import { useState } from "react";

function Search() {
  const [add, setadd] = useState("")
  const [resp, setresp] = useState("")

function searchbar(){
    axios.post("http://localhost:5000/add", {add})
    .then((addVar)=> {
      location.reload()
    })
    .catch(()=>setresp("no url find in the database"))
}

  return (
    <div className="container py-4">
      {/* Header with Add button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Items Table</h5>
        <button onClick={searchbar} className="btn btn-primary d-flex align-items-center">
       <i className="bi bi-plus"></i>
          Add Item
        </button>
      </div>

      {/* Input field */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter item name"
          onChange={(e)=>setadd(e.target.value)}
        />
      </div>
          {}
      {/* Simple table */}
      {/* <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Item Name</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Sample Item</td>
          </tr>
        </tbody>
      </table> */}
    </div>

  );
}

export default Search;

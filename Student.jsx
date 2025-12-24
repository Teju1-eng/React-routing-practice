// src/Components/Student.jsx
import React from 'react';

function Student(props) {
    return (
        <div style={{border: "1px solid #ccc", padding: "10px", margin: "10px"}}>
            <h3>Name: {props.name}</h3>
            <p>Email: {props.email}</p>
            <p>Address: {props.address}</p>
            <p>Age: {props.age}</p>
        </div>
    );
}

export default Student;

// src/Components/StudentsList.jsx
import Student from "./Student";

function StudentsList() {
    return (
        <div>
            <h1>Props in React with Functional components :)</h1>

            <Student 
                name="Teju" 
                email="tejuaher188@gmail.com" 
                address="Nashik"
                age="21"
            />

            <Student 
                name="Sayali" 
                email="sayali123@gmail.com" 
                address="Pune"
                age="19"
            />

            <Student 
                name="Arnav" 
                email="arnav342@gmail.com"
                address="Deola"
                age="15"
            />
        </div>
    );
}

export default StudentsList;

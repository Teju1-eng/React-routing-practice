import React from "react";
import Table from "react-bootstrap/Table";


function Arrays3() {
  const user = [
    { name: "Sayali", email: "saya123@gmail.com" },
    { name: "Mrunal", email: "jhdgf@gmail.com" },
    { name: "Unni", email: "fjdkfn@gmail.com" }
  ];

  return (
    <div className="Arrays3">
      <h1>List with Bootstrap Table :</h1>
      <Table striped variant="dark">
        <tbody>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>

          {user.map((item, i) => {
            return (
              <tr key={i}>
                <td>{item.name}</td>
                <td>{item.email}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

export default Arrays3;

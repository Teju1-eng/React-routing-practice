import React from "react";
import Table from "react-bootstrap/Table";

function Arrays4() {
  const information = [
    {
      name: "Teju",
      email: "teju@hmail.com",
      Mob: 985656757,
      address: [
        { houseno: "10", city: "Nashik", country: "India" },
        { houseno: "20", city: "Nsk", country: "India" },
        { houseno: "30", city: "Delhi", country: "India" },
        { houseno: "40", city: "Nashik", country: "India" }
      ]
    },
    {
      name: "Sam",
      email: "sam243@gmail.com",
      Mob: 46564756,
      address: [
        { houseno: "10", city: "Nashik", country: "India" },
        { houseno: "20", city: "Nsk", country: "India" },
        { houseno: "30", city: "Delhi", country: "India" },
        { houseno: "40", city: "Nashik", country: "India" }
      ]
    },
    {
      name: "Tanu",
      email: "tamu243@gmail.com",
      Mob: 678964756,
      address: [
        { houseno: "10", city: "Nashik", country: "India" },
        { houseno: "20", city: "Nsk", country: "India" },
        { houseno: "30", city: "Delhi", country: "India" },
        { houseno: "40", city: "Nashik", country: "India" }
      ]
    }
  ];

  return (
    <div className="Arrays4">
      <h1>Nested list with nested array:</h1>

      <Table striped bordered hover variant="dark">
        <thead>
          <tr>
            <th>S.no</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mob</th>
            <th>Address</th>
          </tr>
        </thead>

        <tbody>
          {information.map((item, i) => (
            <tr key={i+1}>
                <td>{i}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.Mob}</td>

              <td>
                {item.address.map((addr, index) => (
                  <div key={index}>
                    {addr.houseno}, {addr.city}, {addr.country}
                  </div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Arrays4;

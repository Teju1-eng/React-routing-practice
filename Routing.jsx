import React from "react";
import { BrowserRouter as Router, Link, Route } from "react-router-dom";
function Routing(){
    return(
        <div className="Routing">
            {/* <Router>
                <Link to="/home">Home Page</Link>
                <Link to="/about">About Page</Link>
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />}/>
            </Router> */}
            <h1>Routing Setup:</h1>
            <h5>We can covert components into pages for functionality purpose</h5>
        </div>
    );
}
function Home(){
    return(
        <div>
            <h1>Home Page</h1>
            <p>This is a Home Page of My Webside!!</p>
        </div>
    );
}
function About(){
    return(
        <div>
            <h1>About Page</h1>
            <p>This is a About Page of My Webside!!</p>
        </div>
    );
}
export default Routing;
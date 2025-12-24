// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";

import MyNavbar from "./Components/MyNavbar.jsx";

import Users from "./Components/Users.jsx";
import Functional from "./Components/Functional.jsx";
import Classes from "./Components/Classes.jsx";
import Presentational from "./Components/Presentational.jsx";
import Welcome from "./Components/Welcome.jsx";
import Clickex from "./Components/Clickex.jsx";
import Counter from "./Components/Counter.jsx";
import Togglemsg from "./Components/Togglemsg.jsx";
import StudentsList from "./Components/StudentsList.jsx";
import Teacher from "./Components/Teacher.jsx";
import Form from "./Components/Form.jsx";
import CRendering from "./Components/CRendering.jsx";
import User from "./Components/User.jsx";
import Arrays1 from "./Components/Arrays1.jsx";
import Arrays2 from "./Components/Arrays2.jsx";
import Arrays3 from "./Components/Arrays3.jsx";
import Arrays4 from "./Components/Arrays4.jsx";
import Fragment from "./Components/Fragment.jsx";
import Cols from "./Cols.jsx";
import ChildToParent from "./Components/ChildToParent.jsx";
import Parent from "./Components/Parent.jsx";
import Child from "./Components/Child.jsx";
import PureC from "./PureC.jsx";
import PureCP from "./PureCP.jsx";
import MemoR from "./Components/MemoR.jsx";
import Reff from "./Components/Reff.jsx";
import UseReff1 from "./Components/useReff1.jsx";
import ForwardReff from "./Components/ForwardReff.jsx";
import ForwardChild from "./Components/ForwardChild.jsx";
import ControlledC from "./Components/ControlledC.jsx";
import ControlledC1 from "./Components/ControlledC1.jsx";
import UncontrolledC from "./Components/UncontrolledC.jsx";
import UncontrolledC1 from "./Components/UncontrolledC1.jsx";
import HOCEx from "./Components/HOCEx";
import Routing from "./Components/Routing";
import PageNF from "./Components/PageNF";
import DynamicR from "./Components/DynamicR";
import APIs from "./Components/APIs";
import API2 from "./Components/API2";
import Previous from "./Components/Previous";
import PreviousPs from "./Components/PreviousPs";
import PreviousChild from "./Components/PreviousChild.jsx";
import UpdateButton from "./Components1/UpdateButton.jsx";
import Main from "./Components1/Main.jsx";
import CommonContext  from "./Components1/CommonContext.jsx";
import App from "./Components1/App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MyNavbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/users" element={<Users />} />
          <Route path="/functional" element={<Functional />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/presentational" element={<Presentational />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/clickex" element={<Clickex />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/togglemsg" element={<Togglemsg />} />
          <Route path="/students" element={<StudentsList />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/form" element={<Form />} />
          <Route path="/crendering" element={<CRendering />} />
          <Route path="/user" element={<User />} />
          <Route path="/arrays1" element={<Arrays1 />} />
          <Route path="/arrays2" element={<Arrays2/>} />
          <Route path="/arrays3" element={<Arrays3/>} />
          <Route path="/arrays4" element={<Arrays4/>} />
          <Route path="/fragment" element={<Fragment/>} />
          <Route path="/cols" element={<Cols/>} />
          <Route path="/childtoparent" element={<ChildToParent/>} />
          <Route path="/parent" element={<Parent/>} />
          <Route path="/child" element={<Child/>} />
          <Route path="/purec" element={<PureC/>} />
          <Route path="/purecp" element={<PureCP name="Alice" />} />
          <Route path="/memor" element={<MemoR/>} />
          <Route path="/reff" element={<Reff/>} />
          <Route path="/useReff1" element={<UseReff1 />} />
          <Route path="/ForwardReff" element={<ForwardReff/>} />
          <Route path="/ForwardChild" element={<ForwardChild/>} />
          <Route path="/ControlledC" element={<ControlledC/>} />
          <Route path="/ControlledC1" element={<ControlledC1/>} />
          <Route path="/UncontrolledC" element={<UncontrolledC/>} />
          <Route path="/UncontrolledC1" element={<UncontrolledC1/>} />
          <Route path="/HOCEx" element={<HOCEx/>} />
          <Route path="/Routing" element={<Routing/>} />
          <Route path="*" element={<PageNF/>} />
          <Route path="/DynamicR" element={<DynamicR/>} />
          <Route path="/APIs" element={<APIs/>} />
          <Route path="/API2" element={<API2/>} />
          <Route path="/Previous" element={<Previous/>} />
          <Route path="/PreviousPs" element={<PreviousPs/>} />
          <Route path="/PreviousChild" element={<PreviousChild/>} />
          <Route path="/App" element={<App/>} />
        </Routes>
      </div>

    </BrowserRouter>
  </StrictMode>
);

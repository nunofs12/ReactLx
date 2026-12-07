import "./Login.css";
import { useState } from "react";
import ButtonComponent from "./ButtonComponent";

export default function Login() {
  const [isActive, setIsActive] = useState(false);

  function hello(name) {
    setIsActive(true);
    alert(`Olá, ${name}!`);
  }

  return (
    <div>
      <h2>Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>

      <p className="form-actions"></p>

      <ButtonComponent
        isActive={isActive}
        functionForClick={() => hello("Nuno")}
      >
        Log in
      </ButtonComponent>
    </div>
  );
}

import React from "react";
import "./Sidebar.css";
function Sidebar() {
  return (
    <section className="sidebar">
      <button>
        <img className="logo" src="/clarityLogoc.jpg"></img>
        <span>
          <i className="fa-solid fa-pen-to-square"></i>
        </span>
      </button>

      <ul className="history">
        <li>thread 1</li>
        <li>thread 1</li>
        <li>thread 1</li>
      </ul>

      <p className="infodown">Ved Sunil Nalavade &hearts;</p>
    </section>
  );
}

export default Sidebar;

import React from "react";
import { Link } from "react-router-dom";
import { logo } from "../../assets";

const CRMNavbar = () => {
  return (
    <nav className="w-full flex py-4 px-6 justify-end items-center bg-primary">
      <Link to="/crm">
        <img src={logo} alt="logo" className="w-[100px] h-[100px]" />
      </Link>
    </nav>
  );
};

export default CRMNavbar;

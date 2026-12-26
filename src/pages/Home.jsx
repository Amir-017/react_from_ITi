import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import {  UsersStore } from "../store/UsersStore";


export const Component = () => {
  

  const data = UsersStore((state) => state.users);
  console.log(data);

  return <div>Home</div>;
};



import axios from "axios";
import React, { useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { UsersStore } from "../store/UsersStore";

export const loader = async () => {
  const { data } = await axios.get("https://dummyjson.com/users");

  return data;
};

export const ErrorBoundary = ({ error }) => {
  console.log(error);

  return `<h1>${error}</h1>`;
};

export const Component = () => {
  const { users } = useLoaderData();
  const storeUsers = UsersStore((state) => state.setUsers);
  const result = UsersStore((state) => state.users);
  useEffect(() => {
    storeUsers(users);
  }, [users]);
  console.log(result);

  return <div>products</div>;
};
   
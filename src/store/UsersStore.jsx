import { create } from "zustand";

export const UsersStore = create((set)=>({
  users:[],
  setUsers:(users)=>set({users})
}

))
console.log('hi')

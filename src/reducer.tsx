import { useReducer, useState } from "react";
import { type CompProps, type Action, type StateApi } from "./dataApi";
export const Reducer = (state: { name: String; age: String }, action: Action) => {
  let { type, payload } = action;
  switch (type) {
    case "sendMessage":
      return { ...state, ...payload };
    default:
      return { ...state };
  }
};


export const ReduceApp = (props: CompProps) => {
  const [data, dispatch] = useReducer(
    Reducer,
    { name: "111", age: "" }
  );
  return (
    <div
      onClick={() => {
        dispatch({ type: "sendMessage", payload: { name: "12222" } });
      }}
    >
      {data.name}
    </div>
  );
};
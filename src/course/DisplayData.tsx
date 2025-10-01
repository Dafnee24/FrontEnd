import React from "react";

const DisplayData = () => {
  const nama = "Pangaila, Julia dafnee";
  const user = {
    name: "Pangaila Julia dafnee",
    age: 19,
    callme: "Dafnee 🤗",
  };
  return (
    <>
      <h1>
        Hello my name is {user.name}, my age {user.age}, you can call me{" "}
        {user.callme}
      </h1>
    </>
  );
};

export default DisplayData;

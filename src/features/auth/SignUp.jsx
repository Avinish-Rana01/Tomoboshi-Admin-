import React, { useState, useEffect } from "react";

const SignUp = () => {
  useEffect(() => {
    fetch("https://dummyjson.com/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "emilys",
        password: "emilyspass",
        expiresInMins: 30, // optional, defaults to 60
      }),
    })
      .then((res) => res.json())
      .then(console.log);
  }, []);
  return (
    <>
      <h1>Sign Up</h1>
    </>
  );
};

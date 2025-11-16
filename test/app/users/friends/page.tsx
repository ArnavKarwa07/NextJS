"use client";

import { useState } from "react";

async function makePostRequest() {
  const response = await fetch(`/api/hello`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: "Alice" }),
  });
  const data = await response.json();
  return data;
}

export default function FriendsPage() {
  //   const data = await makePostRequest();
  const [message, setMessage] = useState("");
  const onClick = async () => {
    const { message } = await makePostRequest();
    setMessage(message);
  };
  return (
    <div>
      <h1>Friends Page</h1>
      <p>This is the friends page under users.</p>
      <p>
        API Response: {message} <button onClick={onClick}>Fetch Message</button>
      </p>
    </div>
  );
}

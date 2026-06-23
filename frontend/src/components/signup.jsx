import { useState } from "react";

const Signup = () => {

  const [username, setUsername] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await fetch(

      "http://localhost:5000/signup",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          username,

          email,

          password,

        }),

      }

    );

    const data = await response.json();

    setMessage(data.message);

  }

  catch(error) {

    console.log(error);

  }

};

  return (

    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="border-2 border-gray-300 p-6 rounded-lg"
      >

        <div className="bg-green-400 text-center p-2 mb-4 rounded">

          Signup

        </div>

        <div className="flex flex-col gap-4">

          <div>

            <label htmlFor="username">

              Username:

            </label>

            <input

              type="text"

              id="username"

              value={username}

              placeholder="Enter username"

              className="w-full py-2 px-3 bg-gray-200"

              onChange={(e) =>
                setUsername(e.target.value)
              }

              required

            />

          </div>

          <div>

            <label htmlFor="email">

              Email:

            </label>

            <input

              type="email"

              id="email"

              value={email}

              placeholder="Enter email"

              className="w-full py-2 px-3 bg-gray-200"

              onChange={(e) =>
                setEmail(e.target.value)
              }

              required

            />

          </div>

          <div>

            <label htmlFor="password">

              Password:

            </label>

            <input

              type="password"

              id="password"

              value={password}

              placeholder="Enter password"

              className="w-full py-2 px-3 bg-gray-200"

              onChange={(e) =>
                setPassword(e.target.value)
              }

              required

            />

          </div>

        </div>

        <div className="flex justify-center mt-4">

          <button

            type="submit"

            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"

          >

            Signup

          </button>
          {message && (
  <p className="text-green-600 mt-3">
    {message}
  </p>
)}

        </div>

      </form>

    </div>

  );
};

export default Signup;
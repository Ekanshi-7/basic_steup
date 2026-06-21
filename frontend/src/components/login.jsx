import { useState } from "react";

const Login = () => {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await fetch(

      "http://localhost:5000/login",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          email,

          password,

        }),

      }

    );

    const data = await response.json();

    console.log(data);

  }

  catch(error) {

    console.log(error);

  }

};

  return (

    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="border-2 border-gray-300 p-6 rounded-lg w-96"
      >

        <div className="bg-blue-500 text-white text-center p-2 mb-4 rounded">

          Login

        </div>

        <div className="flex flex-col gap-4">

          <div>

            <label htmlFor="email">

              Email:

            </label>

            <input

              type="email"

              id="email"

              value={email}

              placeholder="Enter email"

              className="w-full py-2 px-3 bg-gray-200 rounded"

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

              className="w-full py-2 px-3 bg-gray-200 rounded"

              onChange={(e) =>
                setPassword(e.target.value)
              }

              required

            />

          </div>

        </div>

        <div className="flex justify-center mt-6">

          <button

            type="submit"

            className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"

          >

            Login

          </button>

        </div>

      </form>

    </div>

  );
};

export default Login;
import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'

function App() {

  const [password, setPassword] = useState('')
  const [characters, setCharacters] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [length, setLength] = useState(10);

  const ref = useRef(null);

  const passwordGenerator = useCallback(() => {
    let str = "";
    let newPassword = "";
    if(characters){
      str += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if(numbers){
      str += "0123456789";
    }
    for(let i=0;i<length;i++){
      let strIndex = Math.floor(Math.random() * str.length)
      newPassword += str[strIndex]
    }

    setPassword(newPassword);
  },[characters, numbers, length])

//check out how useEffect and useCallback work together to avoid infinite loops. The passwordGenerator function is memoized with useCallback, and it is included in the dependency array of useEffect. This ensures that the effect only runs when the dependencies change, preventing unnecessary re-renders and infinite loops. 
// Alright — same exact style, but now with your **broken version (with `password` included)** so you can *see where it goes wrong*.

// ---

// # 🧠 STEP 1 — First render

// React runs:

// ```js
// App();
// ```

// State:

// ```text
// password = ""
// characters = true
// numbers = true
// length = 10
// ```

// ---

// # 🧠 STEP 2 — `useCallback`

// ```js
// useCallback(..., [password, characters, numbers, length])
// ```

// No previous deps → create function:

// ```text
// passwordGenerator = fn₁
// ```

// ---

// # 🧠 STEP 3 — `useEffect` registered

// ```js
// useEffect(() => {
//   passwordGenerator();
// }, [characters, numbers, length, passwordGenerator])
// ```

// 👉 Not executed yet

// ---

// # 🧠 STEP 4 — Render completes

// Now React runs effects.

// ---

// # 🧠 STEP 5 — `useEffect` runs

// ```js
// passwordGenerator(); // fn₁
// ```

// ---

// # 🧠 STEP 6 — Inside function

// ```js
// setPassword("abc");
// ```

// 👉 State changes → re-render

// ---

// # 🔁 STEP 7 — Second render

// React runs:

// ```js
// App();
// ```

// Now:

// ```text
// password = "abc"
// ```

// ---

// # 🚨 STEP 8 — `useCallback` runs again

// ```js
// useCallback(..., [password, characters, numbers, length])
// ```

// Compare deps:

// ```text
// old: ["", true, true, 10]
// new: ["abc", true, true, 10]
// ```

// 👉 password changed

// So:

// ```text
// passwordGenerator = fn₂  (NEW FUNCTION)
// ```

// ---

// # 🚨 STEP 9 — `useEffect` dependency check

// ```js
// [characters, numbers, length, passwordGenerator]
// ```

// Compare:

// ```text
// old: [true, true, 10, fn₁]
// new: [true, true, 10, fn₂]
// ```

// 👉 fn₁ !== fn₂ → changed

// ---

// # 🚨 STEP 10 — Effect runs AGAIN

// ```js
// passwordGenerator(); // fn₂
// ```

// ---

// # 🧠 STEP 11 — Inside function again

// ```js
// setPassword("xyz");
// ```

// 👉 State changes again

// ---

// # 🔁 STEP 12 — Third render

// Same thing happens:

// * password changes again
// * new function fn₃ created
// * effect runs again

// ---

// # 💣 LOOP

// ```text
// effect → function → setPassword
// → render → new function → effect
// → function → setPassword
// → repeat forever
// ```

// ---

// # 🎯 EXACT BREAK POINT

// This line causes everything:

// ```js
// [password, characters, numbers, length]
// ```

// Because:

// ```text
// password changes → new function created
// ```

// And this line reacts:

// ```js
// [passwordGenerator]
// ```

// So:

// ```text
// new function → effect runs again
// ```

// ---

// # 🧠 FINAL SIMPLE TRUTH

// ```text
// You made password control the function,
// and made effect depend on that function,
// and inside effect you change password again.
// ```

// 👉 That’s a perfect circular loop.

// ---

// # ⚡ ONE LINE

// ```text
// password → new function → effect → function → password → ...
// ```

// ---

// Now compare with previous version and you’ll clearly see:

// * **Without password → stable function → no loop**
// * **With password → changing function → loop**

// ---

// If you want next:
// I can show you a **real-world rule to decide dependencies correctly** so you never hit this again.

  useEffect(() => {
    passwordGenerator();
  }, [characters, numbers, length, passwordGenerator])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <h1 className="bg-olive-600 p-2 px-4 items-center text-orange-300 text-6xl m-4 mb-7 font-serif font-bold rounded">Password Generator</h1>
      <div className="w-full flex justify-between items-center bg-gray-700 px-4 py-3 text-2xl max-w-md rounded-lg text-center text-yellow-100 break-all ">
        <input ref={ref} value={password} readOnly className="text-sm bg-transparent outline-none"/>
        <button className="bg-olive-600 p-2 px-4 text-center text-orange-300 text-xl font-serif font-bold rounded mt-0" onClick={() => {
          ref.current.select();
          window.navigator.clipboard.writeText(password);
        }}>copy </button>
      </div>
      <div className="flex mt-4 text-white w-full max-w-md">
        <input
          type="range"
          min="10"
          max="40"
          onChange={(e) => setLength(e.target.value)}
        ></input>
        <label className="ml-2">Length: {length}</label>
        <input
          type="checkbox"
          className="ml-4 text-white"
          name="characters"
          defaultChecked={true}
          onChange={(e) => setCharacters(e.target.checked)}
        ></input>
        <label className="ml-2" htmlFor="characters">Characters</label>
        <input
          type="checkbox"
          className="ml-4 text-white"
          name="numbers"
          defaultChecked={true}
          onChange={(e) => setNumbers(e.target.checked)}
        ></input>
        <label className="ml-2" htmlFor="numbers">Numbers</label>
      </div>
    </div>
  )
}

export default App

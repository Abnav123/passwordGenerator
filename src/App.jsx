import { useState, useCallback, useEffect } from 'react'
import reactLogo from './assets/react.svg'

function App() {

  const [password, setPassword] = useState('')
  const [characters, setCharacters] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [length, setLength] = useState(10);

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
  },[password, characters, numbers, length])

  useEffect(() => {
    passwordGenerator();
  }, [characters, numbers, length])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <h1 className="bg-olive-600 p-2 px-4 text-center text-orange-300 text-6xl m-4 mb-7 font-serif font-bold rounded">Password Generator</h1>
      <div className="w-full bg-gray-700 px-4 py-3 text-2xl max-w-md rounded-lg text-center text-yellow-100 break-all ">{password}</div>
      <div className="flex mt-4 text-white w-full max-w-md">
        <input
          type="range"
          min="10"
          max="100"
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

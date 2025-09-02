import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      console.log(Math.random(),"*",str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed,passwordGenerator])

  return (
    <div
      className="w-screen h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/612266/pexels-photo-612266.jpeg')`,
      }}
    >
      <div className="w-full max-w-xl bg-white/30 backdrop-blur-md text-gray-900 rounded-xl shadow-lg px-6 py-8">
        <h1 className="text-4xl font-bold text-center mb-6 drop-shadow-lg">
          🔐Password Generator
        </h1>

        <div className="flex shadow-lg rounded overflow-hidden mb-6 bg-white/80">
          <input
            type="text"
            value={password}
            className="flex-1 px-4 py-3 text-lg text-gray-800 outline-none bg-transparent"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 text-white font-semibold"
          >
            Copy
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="accent-blue-500 w-full"
            />
            <label className="text-lg font-medium">Length:{length}</label>
          </div>
        <div className='flex justify-center gap-10'>
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="numberInput"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="accent-blue-600 w-5 h-5"
            />
            <label htmlFor="numberInput" className="text-lg font-medium">
              Include Numbers
            </label>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="characterInput"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="accent-blue-600 w-5 h-5"
            />
            <label htmlFor="characterInput" className="text-lg font-medium">
              Include Symbols
            </label>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default App
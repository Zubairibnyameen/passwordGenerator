import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {
  const [length, setLength] = useState(10)
  const [hasNumber, setHasNumber] = useState(true)
  const [hasCharacters, setHasCharacters] = useState(false)
  const [password, setPassword] = useState("")

  const passGenerator = useCallback(()=>{
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    const nums = "0123456789"
    const Characters = "!@#$%^&*()_+"
    let pass = ""

    if(hasNumber) str+=nums
    if(hasCharacters) str+=Characters

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass)
    // return pass
  },[length, hasCharacters,hasNumber,setPassword])
  
  useEffect(() => {
   passGenerator()
  }, [length, hasCharacters,hasNumber])
  
  const passRef = useRef(null)
  const copyPass =()=>{
    window.navigator.clipboard.writeText(password)
    passRef.current.select();
  }
  // console.log(passGenerator())
  return (
    <div className='w-full h-screen bg-black text-white flex justify-center pt-3'>
      <div>
        <div>
          <input 
          ref={passRef}
          type="text" value={password} placeholder='Your password' 
          className='bg-white text-black p-2 m-4 w-80 rounded-2xl' readOnly/>
          <button className='bg-green-300 p-2 m-3 rounded-2xl hover:bg-green-700 text-black cursor-pointer' onClick={copyPass} >Copy</button>
        </div>

        <div>
       <input type="range"
       min={6}
       max={50}
       value={length}
       onChange={(e)=>{
        let len = Number(e.target.value)
        setLength(len)
       }}
       />
       <label>length: {length}</label>

       <div>
      <input type="checkbox" checked={hasNumber} onChange={()=>{
        setHasNumber(!hasNumber)
      }}/>
       <label>Numbers</label>
       </div>
       <div>
      <input type="checkbox" checked={hasCharacters} onChange={()=>{
        setHasCharacters(!hasCharacters)
      }}/>
       <label>Characters</label>
       </div>

        </div>

      </div>
    </div>
  )
}

export default App
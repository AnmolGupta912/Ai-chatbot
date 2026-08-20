import { useState } from "react"

function App() {
  const [prompt, setPrompt] = useState('')
  // const [apiContent, setApiContent] = useState('')
  const [chats, setChats ] = useState([])

  const sendReqToServer = async() => {
    const res = await fetch("http://localhost:3000/chat",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt,
      })
    })
    const apiData = await res.json()
    console.log(apiData)
    return apiData
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    const data = await sendReqToServer()
    const chatObj = {
      user: prompt,
      llm: data.content,
      createdAt: new Date()
    }
    setChats((prev) => [...prev, chatObj])
    setPrompt("")
    console.log("ChatObj : ",chatObj)
  }


  return (
    <>
      <div className="w-full h-screen bg-slate-800 p-10">
          <div className="bg-zinc-700 w-full h-full rounded-2xl relative  overflow-hidden scroll-auto">
                <div className="h-full overflow-y-auto pb-20">
                {chats.map((chat) => (
                  <div key={chat.createdAt} className="flex flex-col gap-3 p-4 scroll-auto">
                  {/* User message */}
                    <div className="flex justify-end">
                        <div className="max-w-[75%] rounded-lg bg-blue-500 px-3 py-2 text-xl text-white">
                          {chat.user}
                        </div>
                    </div>

                  {/* LLM message */}
                    <div className="flex justify-start">
                      <div className="max-w-[75%] rounded-lg bg-red-500 px-3 py-2 text-xl text-white">
                        {chat.llm}
                      </div>
                    </div>
                </div>
                ) )}
                </div>
                <div className=" absolute bottom-0 py-3 bg-zinc-800 w-full">
                  <form onSubmit={handleSubmit} className="flex place-content-center w-full max-w-screen gap-3 h-10">
                    <label className="text-2xl" htmlFor="prompt" >Enter your prompt</label>
                    <input 
                    type="text" 
                    id="prompt" 
                    className="bg-black text-white rounded-2xl border-0 outline-0 w-150 px-3"  
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Here..."
                    />
                  </form>
                </div>
          </div>
      </div>
    </>
  )
}

export default App

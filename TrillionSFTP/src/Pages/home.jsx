import { useState } from 'react'
import '../App.css'

function Home() {
  const [Msg, setMsg] = useState("");
  const [Msg_Body, setMsgBody] = useState([]);
  const handleTextInput = () => {
    if(!Msg) {
      alert("Please enter a message");
      return null;
    }
    const s = Msg.split(" ");
    return (
      <div className="msgCard">
      {
        s.map((word, index) => {
          if(/(https?:\/\/|www\.|\.com|\.net|\.org|\.io|\.gov|\.edu|\.co|\.in)/.test(word)) {
            const url = /^https?:\/\//.test(word) ? word : `http://${word}`;
            return <a key={index} href={url} target="_blank" rel="noopener noreferrer">{word} </a>
          }else {
            return <span key={index}>{word} </span>
          }
        })
      }
      </div>
    );
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('file-upload');
    const file = fileInput.files[0];
    if(file) {
      console.log("File selected:", file.name);
    }
    if(Msg) {
      setMsgBody([...Msg_Body, { id: Date.now(), content: handleTextInput() }]);
    }
    setMsg("");
    fileInput.value = null;
  }
  return (
    <>
      <div className="TitleCard"><h1>TrillionSFTP</h1></div>
      <div className="MsgBody">{Msg_Body.length ? Msg_Body.map(msg => <div key={msg.id}>{msg.content}</div>) : <div className="msgCard">No messages yet</div>}</div>
      <form onSubmit={handleSubmit} className='userMsg'>
        <input type="file" id="file-upload" className="hidden-input" />
        <label htmlFor="file-upload" className="custom-button"><p>File</p></label>
        <input type="text" onChange={(e) => {setMsg(e.target.value)}} value={Msg} />
        <button>{"Send"}</button>
      </form>
    </>
  )
}

export default Home;
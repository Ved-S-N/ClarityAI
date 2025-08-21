import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState } from "react";
import ScaleLoader from "react-spinners/ScaleLoader";

function ChatWindow() {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    prevChats,
    setPrevChats,
    setNewChat,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);

  const getReply = async () => {
    if (!prompt.trim()) return;

    console.log("message", prompt, "threadId", currThreadId);

    // ✅ End "new chat" mode
    setNewChat(false);

    // ✅ Immediately add user's message
    setPrevChats((prev) => [...prev, { role: "user", content: prompt }]);
    setPrompt(""); // clear input box

    setLoading(true);

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: prompt,
        threadId: currThreadId,
      }),
    };

    try {
      const response = await fetch("http://localhost:3000/api/chat", options);
      const res = await response.json();
      console.log("API response:", res);

      // ✅ Check for reply field
      if (res.reply) {
        setReply(res.reply);
        setPrevChats((prev) => [
          ...prev,
          { role: "assistant", content: res.reply },
        ]);
      } else {
        // fallback if API doesn’t return reply
        setPrevChats((prev) => [
          ...prev,
          { role: "assistant", content: "⚠️ No reply from server" },
        ]);
      }
    } catch (e) {
      console.log(e);
      setPrevChats((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Error contacting server" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const override = {
    display: "block",
    margin: "0 auto",
  };

  return (
    <div className="chatWindow">
      <div className="navbar">
        <p>
          ClarityAI <i className="fa-solid fa-chevron-down"></i>
        </p>
        <i className="fa-solid fa-user"></i>
      </div>

      <div className="chat">
        {/* Chat messages */}
        <Chat />

        {/* ✅ Typing indicator inside chat */}
        {loading && (
          <div className="typing-indicator">
            <ScaleLoader
              color="#36d7b7"
              loading={loading}
              cssOverride={override}
              height={20}
              margin={2}
            />
          </div>
        )}
      </div>

      <div className="chat-input">
        <div className="userInput">
          <div id="add">
            <i className="fa-solid fa-plus"></i>
          </div>
          <input
            placeholder="Quench your curiosity"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? getReply() : "")}
          />
          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>

        <div className="info mt-3">
          <p>Take things with a grain of salt</p>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;

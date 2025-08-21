// import React, { useContext, useEffect, useRef } from "react";
// import "./Chat.css";
// import { MyContext } from "./MyContext";
// import ReactMarkdown from "react-markdown";
// import rehypeHighlight from "rehype-highlight";

// function Chat() {
//   const { newChat, prevChats } = useContext(MyContext);
//   const bottomRef = useRef(null);

//   // 👇 Auto-scroll when new messages are added
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [prevChats]);

//   return (
//     <>
//       {newChat && <h1 className="base-display">Start a New Chat</h1>}
//       <div className="chats">
//         {prevChats.map((chat, idx) => (
//           <div
//             className={chat.role === "user" ? "userDiv" : "gptDiv"}
//             key={idx}
//           >
//             <ReactMarkdown
//               rehypePlugins={[rehypeHighlight]}
//               className={chat.role === "user" ? "userMessages" : "gptMessages"}
//             >
//               {chat.content}
//             </ReactMarkdown>
//           </div>
//         ))}

//         {/* 👇 Invisible div that we scroll into view */}
//         <div ref={bottomRef} />
//       </div>
//     </>
//   );
// }

// export default Chat;

import React, { useContext, useEffect, useRef, useState } from "react";
import "./Chat.css";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

// A wrapper to catch errors so React never crashes
function SafeMarkdown({ content, wrapperClass }) {
  try {
    const safeContent = typeof content === "string" ? content : String(content);

    return (
      <div className={wrapperClass}>
        <ReactMarkdown
          rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }]]}
          components={{
            code({ inline, className, children, ...props }) {
              return !inline ? (
                <pre className={className}>
                  <code {...props}>{children}</code>
                </pre>
              ) : (
                <code {...props}>{children}</code>
              );
            },
          }}
        >
          {safeContent}
        </ReactMarkdown>
      </div>
    );
  } catch (err) {
    console.error("Markdown render error:", err, content);
    return <div className="error">⚠️ Failed to render content</div>;
  }
}

function Chat() {
  const { newChat, prevChats } = useContext(MyContext);
  const bottomRef = useRef(null);
  const [latestReply, setLatestReply] = useState("");

  // 👇 Auto-scroll when new messages are added
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [prevChats, latestReply]);

  // 👇 Animate latest GPT reply word-by-word
  useEffect(() => {
    if (!prevChats.length) return;

    const lastMsg = prevChats[prevChats.length - 1];
    if (lastMsg.role !== "assistant") return; // only animate GPT replies

    const words = lastMsg.content.split(" ");
    let idx = 0;
    setLatestReply(""); // reset

    const interval = setInterval(() => {
      setLatestReply((prev) => (prev ? prev + " " + words[idx] : words[idx]));
      idx++;
      if (idx >= words.length) clearInterval(interval);
    }, 80); // speed per word

    return () => clearInterval(interval);
  }, [prevChats]);

  return (
    <>
      {newChat && <h1 className="base-display">Start a New Chat</h1>}
      <div className="chats">
        {prevChats.map((chat, idx) => {
          const isLast =
            idx === prevChats.length - 1 && chat.role === "assistant";

          return (
            <div
              className={chat.role === "user" ? "userDiv" : "gptDiv"}
              key={idx}
            >
              {isLast ? (
                // 👇 Animate only the last assistant message
                <SafeMarkdown
                  content={latestReply || "..."}
                  wrapperClass="gptMessages"
                />
              ) : (
                // 👇 Render older messages normally
                <SafeMarkdown
                  content={chat.content}
                  wrapperClass={
                    chat.role === "user" ? "userMessages" : "gptMessages"
                  }
                />
              )}
            </div>
          );
        })}

        {/* 👇 Invisible div that we scroll into view */}
        <div ref={bottomRef} />
      </div>
    </>
  );
}

export default Chat;

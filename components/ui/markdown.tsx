import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function Markdown({ text }: { text: string }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ children }) => <h1 className="text-3xl font-bold mt-12 mb-6 border-b pb-3">{children}</h1>,

        h2: ({ children }) => <h2 className="text-2xl font-semibold mt-10 mb-4">{children}</h2>,

        h3: ({ children }) => <h3 className="text-xl font-semibold mt-8 mb-3">{children}</h3>,

        p: ({ children }) => <p className="leading-7 text-gray-800  mb-4">{children}</p>,

        span: ({ children }) => <span className="text-gray-800 ">{children}</span>,

        ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,

        ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>,

        li: ({ children }) => <li className="leading-7 text-gray-800 ">{children}</li>,

        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-gray-400 pl-4 italic text-gray-600 dark:text-gray-300 my-6">{children}</blockquote>
        ),
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");
          return match ? (
            <SyntaxHighlighter style={dark} language={match[1]} PreTag="div">
              {String(children).replace(/\n$/, "")}
            </SyntaxHighlighter>
          ) : (
            <code {...props} className={className}>
              {children}
            </code>
          );
        },
      }}
      remarkPlugins={[remarkGfm]}
    >
      {text}
    </ReactMarkdown>
  );
}

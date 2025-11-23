import { useState, useEffect, useRef } from 'react';
import { Code, Eye, Smartphone, Monitor } from 'lucide-react';

function App() {
  const [html, setHtml] = useState(`<div class="box">
  <h1>Hello World</h1>
  <p>Edit the CSS to style this content live!</p>
  <button class="btn">Click Me</button>
</div>`);

  const [css, setCss] = useState(`.box {
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}

h1 {
  color: white;
  font-size: 48px;
  margin: 0 0 20px 0;
  font-weight: bold;
}

p {
  color: rgba(255,255,255,0.9);
  font-size: 18px;
  margin: 0 0 30px 0;
}

.btn {
  background: white;
  color: #667eea;
  padding: 12px 32px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn:hover {
  transform: scale(1.05);
}`);

  const [activeView, setActiveView] = useState<'split' | 'css' | 'preview'>('split');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const document = iframe.contentDocument;
    if (!document) return;

    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              margin: 0;
              padding: 20px;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              background: #f7fafc;
            }
            ${css}
          </style>
        </head>
        <body>
          ${html}
        </body>
      </html>
    `;

    document.open();
    document.write(content);
    document.close();
  }, [html, css]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Code className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-gray-800">Live CSS Editor</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('split')}
            className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'split'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Monitor className="w-4 h-4" />
            Split
          </button>
          <button
            onClick={() => setActiveView('css')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'css'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Code className="w-4 h-4" />
            <span className="hidden sm:inline">CSS</span>
          </button>
          <button
            onClick={() => setActiveView('preview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeView === 'preview'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Preview</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div
          className={`${
            activeView === 'preview' ? 'hidden' : activeView === 'css' ? 'w-full' : 'w-full md:w-1/2'
          } flex flex-col border-r border-gray-200 bg-white`}
        >
          <div className="px-6 py-3 border-b border-gray-200 bg-gray-50">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">CSS Editor</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <textarea
              value={css}
              onChange={(e) => setCss(e.target.value)}
              className="w-full h-full p-6 font-mono text-sm resize-none focus:outline-none bg-gray-900 text-gray-100"
              spellCheck={false}
            />
          </div>
        </div>

        <div
          className={`${
            activeView === 'css' ? 'hidden' : activeView === 'preview' ? 'w-full' : 'hidden md:block md:w-1/2'
          } flex flex-col bg-white`}
        >
          <div className="px-6 py-3 border-b border-gray-200 bg-gray-50">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Live Preview</h2>
          </div>
          <div className="flex-1 overflow-auto">
            <iframe
              ref={iframeRef}
              className="w-full h-full border-0"
              title="preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

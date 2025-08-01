import { useState } from "react";

export default function AIAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleChat = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
          <i className="fas fa-robot text-white"></i>
        </div>
        <div>
          <h3 className="font-semibold text-neutral-800">AI Policy Navigator</h3>
          <p className="text-sm text-neutral-500">Ask me about your coverage</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg p-4 mb-4">
        <p className="text-sm text-neutral-700">
          "Based on your current coverage, your next ultrasound will be fully covered. Would you like me to pre-authorize it?"
        </p>
      </div>
      
      {isExpanded && (
        <div className="bg-white rounded-lg p-4 mb-4 space-y-3">
          <div className="flex space-x-2">
            <input 
              type="text" 
              placeholder="Ask about your policy..."
              className="flex-1 p-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-accent focus:border-accent"
            />
            <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-purple-800 transition-colors">
              <i className="fas fa-paper-plane text-sm"></i>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs hover:bg-neutral-200 transition-colors">
              What's covered?
            </button>
            <button className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs hover:bg-neutral-200 transition-colors">
              Claim status
            </button>
            <button className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs hover:bg-neutral-200 transition-colors">
              Schedule appointment
            </button>
          </div>
        </div>
      )}
      
      <button 
        onClick={toggleChat}
        className="w-full bg-accent text-white py-2 px-4 rounded-lg font-medium hover:bg-purple-800 transition-colors"
      >
        {isExpanded ? 'Close Chat' : 'Chat with AI Assistant'}
      </button>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChatMessage } from '@/lib/types';

const suggestedQuestions = [
  'What are the side effects of my current medications?',
  'Can I take these medicines together?',
  'What should I do if I miss a dose?',
  'Are there any dietary restrictions with my medications?',
  'When will I see improvements from my medications?',
  'How do I store my medications properly?',
];

export default function AskAIPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const aiResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: generateAIResponse(messageText),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, aiResponse]);
    setIsLoading(false);
  };

  const generateAIResponse = (question: string): string => {
    const responses: Record<string, string> = {
      'side effects': 'Common side effects vary by medication. Monitor for dizziness, nausea, or headaches and report any unusual symptoms to your doctor immediately.',
      'together': 'Check with your doctor about drug interactions. Some medications can reduce effectiveness or cause adverse reactions when combined.',
      'miss': 'If you miss a dose, take it as soon as you remember unless it\'s almost time for the next dose. Never double dose.',
      'dietary': 'Some medications should be taken with food, others on an empty stomach. Avoid alcohol and grapefruit with certain medications.',
      'improvements': 'Most medications take 2-4 weeks to show effects. Continue taking as prescribed and monitor progress.',
      'store': 'Store medications at room temperature away from moisture and heat. Keep away from children and pets. Check expiration dates regularly.',
    };

    const lowerQuestion = question.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }

    return 'Based on your prescriptions, I recommend discussing this question with your doctor for personalized advice. Always consult healthcare professionals for medical decisions.';
  };

  return (
    <>
      <Navbar title="Ask AI Pharmacist" />
      <div className="flex-1 flex flex-col">
        {/* Chat Area */}
        <div className="flex-1 overflow-auto p-8">
          {messages.length === 0 ? (
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="text-center space-y-3 py-12">
                <p className="text-5xl">💬</p>
                <h2 className="text-2xl font-bold text-foreground">
                  Ask Your AI Pharmacist
                </h2>
                <p className="text-muted-foreground">
                  Get instant answers about your medications and prescriptions
                </p>
              </div>

              {/* Suggested Questions */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">Popular questions:</p>
                <div className="grid gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(question)}
                      className="p-3 text-left rounded-lg bg-card border border-border hover:bg-secondary transition-colors text-foreground text-sm"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border text-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-card border border-border text-foreground px-4 py-3 rounded-lg">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-100"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-border bg-card p-6">
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !isLoading) {
                    handleSendMessage(input);
                  }
                }}
                placeholder="Ask a question about your medications..."
                disabled={isLoading}
                className="flex-1 border-border"
              />
              <Button
                onClick={() => handleSendMessage(input)}
                disabled={isLoading || !input.trim()}
              >
                Send
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3 text-center">
              💡 For urgent medical concerns, contact your doctor directly
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

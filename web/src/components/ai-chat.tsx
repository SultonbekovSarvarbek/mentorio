"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, AlertCircle } from "lucide-react";
import { type Language, translations } from "@/lib/i18n";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIChatProps {
  lang: Language;
}

export function AIChat({ lang }: AIChatProps) {
  const t = translations[lang];
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remainingRequests, setRemainingRequests] = useState<number | null>(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior
      });
    }
  };

  useEffect(() => {
    // Only auto-scroll if user is near the bottom (within 100px) or if it's the first message
    if (chatContainerRef.current) {
      const container = chatContainerRef.current;
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      const hasNoMessages = messages.length === 0;
      
      if (isNearBottom || hasNoMessages) {
        setTimeout(() => scrollToBottom(), 100);
      }
    }
  }, [messages]);

  const sendMessage = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    
    // Always scroll to bottom when user sends a message
    setTimeout(() => scrollToBottom("smooth"), 50);

    try {
      const { apiRequest, apiConfig } = await import('@/lib/api');
      
      const data = await apiRequest<{ response: string; remaining_requests: number; usage?: object }>(apiConfig.endpoints.chat, {
        method: 'POST',
        body: JSON.stringify({
          message: text,
          locale: lang
        }),
      });

      // Update remaining requests from response data
      if (data.remaining_requests !== undefined) {
        setRemainingRequests(data.remaining_requests);
        if (data.remaining_requests === 0) {
          setIsRateLimited(true);
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (err: unknown) {
      console.error('Chat error:', err);
      
      // Handle rate limit error specifically
      if (err && typeof err === 'object' && 'message' in err && typeof err.message === 'string' && (
        err.message.includes('Rate limit exceeded') || 
        err.message.includes('Free limit reached') ||
        err.message.includes('У вас 5 бесплатных сообщений')
      )) {
        // Use the detailed error message from backend (includes Russian translation)
        setError(err.message as string);
        setRemainingRequests(0);
        setIsRateLimited(true);
      } else {
        setError(t.chat.errorGeneral);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const autoResize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    autoResize();
  };



  return (
    <Card className="w-full max-w-4xl mx-auto h-[600px] flex flex-col">
      <CardHeader className="border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-600" />
              {t.chat.title}
            </CardTitle>
            <CardDescription>{t.chat.subtitle}</CardDescription>
            {/* Temporary debug info - remove after testing */}
            <div className="text-xs text-gray-400 mt-1">
              API URL: {process.env.NEXT_PUBLIC_API_URL || 'https://api.prepo.uz'}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {remainingRequests !== null && (
              <Badge variant="secondary">
                {remainingRequests} left
              </Badge>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-500">
          {t.chat.limitWarning}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 min-h-0">
        {/* Messages */}
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4 max-h-full">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">{t.chat.subtitle}</p>
              
              {/* Example Questions */}
              {/* <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center justify-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  {lang === 'ru' ? 'Примеры вопросов:' : 'Example questions:'}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {t.chat.exampleQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleExampleClick(question)}
                      className="text-xs"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div> */}
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
              )}
              
              <div
                className={`max-w-[70%] rounded-lg px-4 py-2 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
                <div className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-blue-600" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-2">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-current rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1 h-1 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                  {t.chat.sending}
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Error Display */}
        {error && (
          <div className={`mx-4 mb-2 p-4 rounded-lg border ${
            error === t.chat.rateLimitReached
              ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300'
              : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
          }`}>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium mb-1">{error}</p>
                {error === t.chat.rateLimitReached && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2 text-xs border-orange-300 hover:bg-orange-100 dark:border-orange-700 dark:hover:bg-orange-900/40"
                    onClick={() => {
                      const preorderButton = document.querySelector('[data-preorder-trigger]') as HTMLElement;
                      preorderButton?.click();
                    }}
                  >
                    {lang === 'ru' ? 'Зарегистрироваться' : 'Register Now'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t p-4 flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={isRateLimited ? (lang === 'ru' ? 'Лимит исчерпан' : 'Limit reached') : t.chat.placeholder}
              disabled={isLoading || isRateLimited}
              className="flex-1 min-h-[40px] max-h-[120px] resize-none overflow-hidden"
              rows={1}
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim() || isRateLimited}
              size="icon"
              className="self-end"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

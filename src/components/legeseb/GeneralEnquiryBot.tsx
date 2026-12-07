import { useEffect, useRef, useState } from "react";
import { Check, Copy, LifeBuoy, Mail, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { answerGeneralEnquiry, GENERAL_QUESTIONS } from "@/lib/legeseb/generalEnquiries";

type Message = { role: "assistant" | "user"; text: string; needsSupport?: boolean };

export function GeneralEnquiryBot({ supportEmail }: { supportEmail?: string }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: "Hello! Welcome to Plutonium31. What would you like to know about finding leads, outreach drafts or lead progress? General enquiries only—please keep private information out of this chat." }]);
  const [copyStatus, setCopyStatus] = useState("");
  const history = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const el = history.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open, copyStatus]);

  function submit(question: string) {
    const text = question.trim();
    if (!text) return;
    const reply = answerGeneralEnquiry(text);
    setMessages((current) => [...current, { role: "user", text }, { role: "assistant", ...reply }]);
    setInput("");
    setCopyStatus("");
    inputRef.current?.focus();
  }

  const lastQuestion = [...messages].reverse().find((message) => message.role === "user")?.text ?? "General enquiry";
  const summary = `Plutonium31 support enquiry\n\nQuestion: ${lastQuestion}\n\nPlease review this enquiry. No support ticket has been submitted by the chatbot.`;

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Enquiry copied. Send it to your support contact; nothing has been submitted automatically.");
    } catch {
      setCopyStatus("Copy is unavailable. Please select and copy your question from this chat.");
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button size="icon" className="size-12 rounded-full" aria-label={open ? "Hide enquiry chat" : "Open enquiry chat"} title="General enquiries">
            {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
          </Button>
        </PopoverTrigger>
        <PopoverContent side="top" align="end" sideOffset={12} collisionPadding={12} className="flex max-h-[calc(100dvh-6rem)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden p-0 motion-reduce:animate-none" aria-label="Plutonium31 general enquiries">
          <header className="flex shrink-0 items-center gap-3 border-b border-border bg-secondary px-4 py-3">
            <MessageCircle className="size-5 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">Plutonium31 Assistant</h2>
              <p className="text-xs text-muted-foreground">General enquiries</p>
            </div>
            <Button variant="ghost" size="icon" aria-label="Close enquiry chat" title="Close chat" onClick={() => setOpen(false)}><X /></Button>
          </header>
          <div ref={history} role="log" aria-live="polite" aria-relevant="additions" className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 text-sm">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "ml-6 rounded-md bg-primary px-3 py-2 text-primary-foreground" : "mr-2 space-y-3"}>
                <p className="whitespace-pre-wrap break-words leading-relaxed">{message.text}</p>
                {message.needsSupport && (
                  <div className="space-y-2 border-l-2 border-primary pl-3">
                    <p className="flex items-center gap-2 font-medium"><LifeBuoy className="size-4" />Support review</p>
                    {supportEmail ? (
                      <Button asChild variant="outline" size="sm"><a href={`mailto:${supportEmail}?subject=${encodeURIComponent("Plutonium31 enquiry")}&body=${encodeURIComponent(summary)}`}><Mail />Email support</a></Button>
                    ) : <p className="text-xs text-muted-foreground">Support contact is not connected yet. Copy your enquiry and share it with your usual support contact.</p>}
                    <Button variant="outline" size="sm" onClick={copyEnquiry}>{copyStatus.startsWith("Enquiry copied") ? <Check /> : <Copy />}Copy enquiry</Button>
                  </div>
                )}
              </div>
            ))}
            {messages.length === 1 && <div className="flex flex-col items-start gap-2">{GENERAL_QUESTIONS.map((question) => <Button key={question} variant="outline" size="sm" className="h-auto max-w-full whitespace-normal py-2 text-left" onClick={() => submit(question)}>{question}</Button>)}</div>}
          </div>
          {copyStatus && <p role="status" className="shrink-0 px-4 pb-2 text-xs text-muted-foreground">{copyStatus}</p>}
          <form className="flex shrink-0 gap-2 border-t border-border p-3" onSubmit={(event) => { event.preventDefault(); submit(input); }}>
            <Input ref={inputRef} aria-label="Your general enquiry" placeholder="Ask a general question…" maxLength={1000} value={input} onChange={(event) => setInput(event.target.value)} />
            <Button type="submit" size="icon" disabled={!input.trim()} aria-label="Send enquiry" title="Send enquiry"><Send /></Button>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
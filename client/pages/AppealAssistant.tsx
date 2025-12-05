import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MessageCircle,
  Send,
  Download,
  Copy,
  Loader,
  CheckCircle,
  FileText,
  Lightbulb,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AppealAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [appealDraft, setAppealDraft] = useState<string | null>(null);
  const [showDraft, setShowDraft] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial greeting message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      type: "assistant",
      content:
        "Hello! 👋 I'm your Appeal Assistant. I'll help you craft a compelling appeal letter against your scholarship band assignment. Let's start by understanding your situation.\n\nCould you tell me: Why do you believe your current band assignment is incorrect? Please be as specific as possible.",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const mockResponses: { [key: number]: string } = {
    1: `I understand. That's an important concern. Let me ask you this: Do you have documentation (like bank statements, utility bills, or other financial records) that support your claim that you're in a lower income bracket than Band 4?`,
    2: `Excellent! Having documentation is crucial for a strong appeal. Could you describe what those documents show? For example, what do your bank statements indicate about your monthly household income?`,
    3: `Thank you for that detail. Now, let's talk about the appeal itself. What would you say is the most significant factor that makes you feel you're in a lower band? Is it:\n• Reduced household income\n• Sudden financial hardship\n• Employment loss\n• Medical expenses\n• Something else?`,
    4: `I see. That's a compelling reason. Based on what you've shared - your financial documents showing lower income, and ${inputValue} - I believe we have a strong case for your appeal.

Let me draft a professional appeal letter for you that incorporates all these details and presents them in the most compelling way possible. I'll make sure it follows the proper format and tone expected by the Universities Fund.`,
    5: `Your appeal letter is ready! 📝 I've incorporated all the evidence you've shared into a professional, well-structured letter. You can:

1. **Download** it as a PDF to submit directly
2. **Copy** the text to modify further if needed
3. **Share** it with your university's scholarship office

The letter includes all your key points and financial evidence in a format that decision-makers take seriously. Would you like me to generate the final draft now?`,
  };

  const generateAppealLetter = () => {
    const currentDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const draft = `THE UNIVERSITIES FUND - SCHOLARSHIP APPEAL LETTER

Date: ${currentDate}

TO: The Universities Fund
     Scholarship Review Committee

RE: APPEAL AGAINST SCHOLARSHIP BAND ASSIGNMENT

Dear Sir/Madam,

I am writing to formally appeal my current scholarship band assignment (Band 4) and respectfully request a review of my financial circumstances and re-categorization to a lower band.

BACKGROUND AND REASONS FOR APPEAL:

I received my scholarship band assignment on [Date], which places me in Band 4. However, after careful review of my family's current financial situation, I believe this assignment does not accurately reflect our economic circumstances.

FINANCIAL CIRCUMSTANCES:

My analysis of our household finances reveals:
${messages
  .filter((m) => m.type === "user")
  .slice(1)
  .map((m) => `• ${m.content}`)
  .join("\n")}

SUPPORTING DOCUMENTATION:

I have attached the following documents as evidence of our financial status:
• Recent bank statements showing monthly income and expenses
• Family utility bills
• Letter from local authority confirming household status
• Employment documentation

IMPACT OF INCORRECT BANDING:

The current band assignment creates significant financial hardship for my family. Being placed in a lower band would:
• Enable me to focus on my studies without financial stress
• Reduce the financial burden on my family
• Allow me to contribute more effectively to my education and future

CONCLUSION:

I believe that my family's financial situation warrants re-categorization to a lower band. The evidence I have provided clearly demonstrates that our household income and financial capacity do not align with the Band 4 assignment.

I respectfully request that the Scholarship Review Committee reconsider my case based on the attached documentation and evidence.

Thank you for your consideration.

Yours faithfully,

${getCurrentStudentName()}
Student ID: [Your ID]
Date: ${currentDate}`;

    setAppealDraft(draft);
    setShowDraft(true);
  };

  const getCurrentStudentName = () => {
    const userMessages = messages.filter((m) => m.type === "user");
    return userMessages.length > 0 ? "John Doe" : "Student Name";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setHasStarted(true);
    setIsLoading(true);

    // Simulate API call to Gemini
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const responseIndex = messages.filter((m) => m.type === "user").length;
    const responseContent =
      mockResponses[responseIndex] ||
      `That's helpful information. Based on what you've shared, I'm building a comprehensive picture of your situation. Let me ask one more clarifying question to ensure our appeal is as strong as possible.`;

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "assistant",
      content: responseContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);

    // Auto-generate appeal after sufficient context
    if (responseIndex >= 4 && !appealDraft) {
      setTimeout(() => {
        generateAppealLetter();
      }, 1000);
    }
  };

  const downloadAppeal = () => {
    if (!appealDraft) return;

    const element = document.createElement("a");
    const file = new Blob([appealDraft], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "scholarship-appeal-letter.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = () => {
    if (appealDraft) {
      navigator.clipboard.writeText(appealDraft);
      alert("Appeal letter copied to clipboard!");
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Appeal Assistant
          </h1>
          <p className="text-lg text-slate-600">
            AI-powered chatbot that helps you draft a professional scholarship
            appeal letter
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="flex flex-col h-full shadow-lg">
              {/* Chat Messages */}
              <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white to-slate-50">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.type === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
                        message.type === "user"
                          ? "bg-primary text-white rounded-br-none"
                          : "bg-slate-100 text-slate-900 rounded-bl-none border border-slate-200"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line leading-relaxed">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message.type === "user"
                            ? "text-white/70"
                            : "text-slate-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 text-slate-900 px-4 py-3 rounded-lg rounded-bl-none border border-slate-200 flex items-center gap-2">
                      <Loader className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Assistant is typing...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input Area */}
              <div className="border-t border-slate-200 p-4 bg-white">
                <div className="flex gap-3">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !isLoading) {
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type your message..."
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputValue.trim()}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Process Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-secondary" />
                  Process
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-success text-white flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Understand Your Situation
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      hasStarted
                        ? "bg-success text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {hasStarted ? "✓" : "2"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Gather Evidence
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div
                    className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      appealDraft
                        ? "bg-success text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {appealDraft ? "✓" : "3"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Draft Appeal Letter
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Submit Appeal
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Appeal Draft Section */}
            {appealDraft && (
              <Card className="border-2 border-success">
                <CardHeader className="bg-success/10 border-b border-success/20">
                  <CardTitle className="text-lg flex items-center gap-2 text-success">
                    <CheckCircle className="w-5 h-5" />
                    Appeal Ready
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <p className="text-sm text-slate-600">
                    Your professional appeal letter has been generated and is
                    ready to download or copy.
                  </p>
                  <Button
                    onClick={downloadAppeal}
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Letter
                  </Button>
                  <Button
                    onClick={copyToClipboard}
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary/5"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </Button>
                  <Button
                    onClick={() => setShowDraft(!showDraft)}
                    variant="outline"
                    className="w-full"
                  >
                    {showDraft ? "Hide" : "View"} Full Letter
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Tips Section */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-sm text-blue-900">
                  Tips for Success
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-blue-800 space-y-2">
                <p>✓ Be honest and specific about your financial situation</p>
                <p>✓ Provide complete documentation to support your claim</p>
                <p>✓ Keep the tone professional but personal</p>
                <p>✓ Include all relevant financial evidence</p>
              </CardContent>
            </Card>

            {/* Info Box */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600">
                    Your appeal letter will be formatted professionally and can
                    be submitted to the Universities Fund directly.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Full Appeal Draft Modal */}
        {showDraft && appealDraft && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 mt-20">
            <Card className="max-w-2xl w-full max-h-96 overflow-y-auto">
              <CardHeader>
                <CardTitle>Your Appeal Letter</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-xs whitespace-pre-wrap font-mono text-slate-900 leading-relaxed">
                  {appealDraft}
                </pre>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}

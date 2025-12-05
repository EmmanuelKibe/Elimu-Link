import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Zap,
  TrendingUp,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  FileText,
  BarChart3,
} from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 -z-10" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full -z-10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full -z-10 blur-3xl" />

        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Powered by Google Cloud AI
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              Elimu-Link
            </span>
            <br />
            <span className="text-slate-700">
              Scholarship Verification Made Intelligent
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Combat scholarship banding errors with AI-driven verification,
            real-time tracking, and intelligent appeal assistance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/verify">
              <Button className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-base">
                Start Verification <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/tracker">
              <Button
                variant="outline"
                className="h-12 px-8 text-base border-primary text-primary hover:bg-primary/5"
              >
                View Dashboard
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>Secure & Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>Real-time Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Three Powerful Features
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to verify, track, and appeal your scholarship
            band
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1: Band Verification */}
          <div className="group bg-white rounded-xl p-8 border border-slate-200 hover:border-primary hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
              <FileText className="w-6 h-6 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              AI-Driven Band Verification
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Upload family utility bills, MPESA statements, or Chief's letters.
              Our Gemini AI analyzes documents to create a Financial Reality
              Score.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Document-based evidence analysis
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Financial Reality Score
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Automatic appeal flagging
                </span>
              </div>
            </div>
            <Link to="/verify">
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/5"
              >
                Start Verification
              </Button>
            </Link>
          </div>

          {/* Feature 2: Scholarship Tracker */}
          <div className="group bg-white rounded-xl p-8 border border-slate-200 hover:border-primary hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
              <BarChart3 className="w-6 h-6 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Scholarship Tracker
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Real-time dashboard tracking your scholarship funds through every
              stage: Treasury → HELB → Bank → Your Account.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Live fund tracking
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  State machine architecture
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Instant notifications
                </span>
              </div>
            </div>
            <Link to="/tracker">
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/5"
              >
                View Tracker
              </Button>
            </Link>
          </div>

          {/* Feature 3: Appeal Assistant */}
          <div className="group bg-white rounded-xl p-8 border border-slate-200 hover:border-primary hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
              <MessageSquare className="w-6 h-6 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Appeal Assistant
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Chat with our AI to explain why you're wrongly categorized. It
              automatically drafts a professional, evidence-backed appeal
              letter.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Intelligent chatbot
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Auto-generated appeals
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-1" />
                <span className="text-sm text-slate-700">
                  Professional formatting
                </span>
              </div>
            </div>
            <Link to="/appeal">
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/5"
              >
                Start Appeal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-300">
              A simple three-step process to get your scholarship verified and
              tracked
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Upload Evidence",
                description:
                  "Submit your family utility bills, MPESA statements, or Chief's letters through our secure portal.",
              },
              {
                step: "2",
                title: "AI Analysis",
                description:
                  "Our Gemini AI analyzes your documents to create a Financial Reality Score that contradicts errors.",
              },
              {
                step: "3",
                title: "Track & Appeal",
                description:
                  "Monitor your scholarship in real-time and use our assistant to draft appeals if needed.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-secondary text-slate-900 font-bold flex items-center justify-center text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-300">{item.description}</p>
                  </div>
                </div>
                {item.step !== "3" && (
                  <div className="hidden md:block absolute top-5 -right-4 text-slate-600">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { number: "98%", label: "Accuracy in Document Analysis" },
            { number: "24/7", label: "Real-time Scholarship Tracking" },
            { number: "50%", label: "Faster Appeal Processing" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <p className="text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 px-4 sm:px-6 lg:px-8 rounded-2xl mx-4 sm:mx-6 lg:mx-8 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Verify Your Scholarship?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Join thousands of students getting their scholarship bands verified
            with AI-driven accuracy.
          </p>
          <Link to="/verify">
            <Button className="bg-white text-primary hover:bg-white/90 h-12 px-8 text-base font-semibold">
              Get Started Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

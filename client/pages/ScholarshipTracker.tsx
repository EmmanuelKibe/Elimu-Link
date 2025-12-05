import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Bell,
  Download,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";

interface FundStatus {
  stage: string;
  label: string;
  completed: boolean;
  completedDate: string | null;
  amount: number;
}

interface Transaction {
  id: string;
  date: string;
  stage: string;
  description: string;
  amount: number;
  status: "completed" | "pending" | "in_progress";
}

export default function ScholarshipTracker() {
  const [showBalance, setShowBalance] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(
    null,
  );

  const totalAmount = 150000;
  const receivedAmount = 100000;

  const fundStages: FundStatus[] = [
    {
      stage: "treasury",
      label: "Released by Treasury",
      completed: true,
      completedDate: "2024-09-01",
      amount: 150000,
    },
    {
      stage: "helb",
      label: "Received by HELB",
      completed: true,
      completedDate: "2024-09-05",
      amount: 150000,
    },
    {
      stage: "bank",
      label: "Disbursed to Bank",
      completed: true,
      completedDate: "2024-09-10",
      amount: 100000,
    },
    {
      stage: "student",
      label: "Credited to Student Account",
      completed: true,
      completedDate: "2024-09-12",
      amount: 100000,
    },
  ];

  const transactions: Transaction[] = [
    {
      id: "1",
      date: "2024-09-12",
      stage: "Student Account",
      description: "Funds credited to your bank account (KCB)",
      amount: 100000,
      status: "completed",
    },
    {
      id: "2",
      date: "2024-09-10",
      stage: "Bank Disbursement",
      description: "HELB transferred funds to bank",
      amount: 100000,
      status: "completed",
    },
    {
      id: "3",
      date: "2024-09-05",
      stage: "HELB Processing",
      description: "HELB received funds from Treasury",
      amount: 150000,
      status: "completed",
    },
    {
      id: "4",
      date: "2024-09-01",
      stage: "Treasury Release",
      description: "Ministry released scholarship funds",
      amount: 150000,
      status: "completed",
    },
  ];

  const completedStages = fundStages.filter((s) => s.completed).length;
  const progress = (completedStages / fundStages.length) * 100;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Scholarship Tracker
          </h1>
          <p className="text-lg text-slate-600">
            Real-time tracking of your scholarship funds through every stage of
            processing
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Awarded</p>
                  <p className="text-2xl font-bold text-slate-900">
                    KES {totalAmount.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Received</p>
                  <p className="text-2xl font-bold text-success">
                    KES {receivedAmount.toLocaleString()}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-success/20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    KES {(totalAmount - receivedAmount).toLocaleString()}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600/20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Progress</p>
                  <p className="text-2xl font-bold text-primary">
                    {Math.round(progress)}%
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Tracker */}
          <div className="lg:col-span-2 space-y-8">
            {/* State Machine Visualization */}
            <Card>
              <CardHeader>
                <CardTitle>Fund Flow Status</CardTitle>
                <CardDescription>
                  Track your scholarship through each stage
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Overall Progress</span>
                    <span className="font-semibold text-slate-900">
                      {completedStages}/{fundStages.length} Complete
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Stages Timeline */}
                <div className="space-y-4">
                  {fundStages.map((stage, index) => (
                    <div key={stage.stage}>
                      <div className="flex items-start gap-4">
                        {/* Stage Indicator */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                              stage.completed
                                ? "bg-success text-white"
                                : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {stage.completed ? (
                              <CheckCircle className="w-6 h-6" />
                            ) : (
                              <Clock className="w-6 h-6" />
                            )}
                          </div>
                          {index < fundStages.length - 1 && (
                            <div className="w-1 h-12 bg-slate-200 mt-2" />
                          )}
                        </div>

                        {/* Stage Content */}
                        <div className="flex-1 pt-1 pb-4">
                          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-slate-900">
                                {stage.label}
                              </h4>
                              {stage.completed && (
                                <span className="text-xs font-medium text-success bg-success/10 px-3 py-1 rounded-full">
                                  Complete
                                </span>
                              )}
                            </div>
                            {stage.completedDate && (
                              <p className="text-sm text-slate-600 mb-3">
                                Completed on{" "}
                                {new Date(
                                  stage.completedDate,
                                ).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            )}
                            <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded text-sm font-medium">
                              KES {stage.amount.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transaction History */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>
                    Detailed record of all fund movements
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() =>
                        setSelectedTransaction(
                          selectedTransaction === tx.id ? null : tx.id,
                        )
                      }
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <p className="font-medium text-slate-900">
                              {tx.stage}
                            </p>
                            {tx.status === "completed" && (
                              <CheckCircle className="w-4 h-4 text-success" />
                            )}
                          </div>
                          <p className="text-sm text-slate-600">
                            {tx.description}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(tx.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-900">
                            KES {tx.amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-success mt-1">
                            {tx.status === "completed" && "Completed"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Account Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Bank Name</p>
                  <p className="font-medium text-slate-900">
                    Kenya Commercial Bank (KCB)
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Account Number</p>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-slate-900 font-medium">
                      {showBalance ? "1234567890" : "•••••••••••"}
                    </p>
                    <button
                      onClick={() => setShowBalance(!showBalance)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      {showBalance ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Account Holder</p>
                  <p className="font-medium text-slate-900">
                    John Doe Kipchoge
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border-l-2 border-success pl-3 py-1">
                  <p className="text-sm font-medium text-slate-900">
                    Funds Received
                  </p>
                  <p className="text-xs text-slate-600">
                    Your scholarship funds were credited 2 days ago
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1">
                  <p className="text-sm font-medium text-slate-900">
                    Processing Started
                  </p>
                  <p className="text-xs text-slate-600">
                    Bank processing began 7 days ago
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1">
                  <p className="text-sm font-medium text-slate-900">
                    Verification Complete
                  </p>
                  <p className="text-xs text-slate-600">
                    Your band was verified 12 days ago
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-blue-800">
                  Having issues with your scholarship tracking? Contact our
                  support team.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Contact Support
                </Button>
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="bg-slate-50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-sm">About This Dashboard</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600 space-y-2">
                <p>
                  This dashboard uses real-time updates from Cloud SQL and
                  Firebase.
                </p>
                <p>
                  Data refreshes automatically every 5 minutes or when status
                  changes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

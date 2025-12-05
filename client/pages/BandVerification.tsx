// =========================================================
//  BAND VERIFICATION — FULLY MERGED WITH NEW FORM COMPONENT
// =========================================================
import Layout from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Banding } from "../components/ui/banding"

import React, { useState, useRef } from "react";
import {
  Mail, Phone, User, BookOpen, Upload, DollarSign, Home, Heart,
  FileText, ChevronDown, ChevronUp, Calendar,
  Loader, Zap, CheckCircle, AlertTriangle
} from "lucide-react";
import submitToCloudFunction from "../submittocloud"

// =========================================================
// NEW FORM FIELD COMPONENTS
// =========================================================

const academicYears = Array.from({ length: 25 }, (_, i) => (new Date().getFullYear() - 2) - i)
  .sort((a, b) => b - a);

const InputField = ({ label, name, type = 'text', icon: Icon, required = false, placeholder = '', value, onChange, min, pattern }) => (
  <div className="flex flex-col space-y-1">
    <label htmlFor={name} className="text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        min={min}
        pattern={pattern}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 shadow-sm text-sm"
      />
    </div>
  </div>
);

const SelectField = ({ label, name, required, options, icon: Icon, value, onChange }) => (
  <div className="flex flex-col space-y-1">
    <label htmlFor={name} className="text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 shadow-sm text-sm appearance-none bg-white"
      >
        {options.map((opt, i) => (
          <option key={i} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  </div>
);

const FileUploadField = ({ label, name, required = false, file, onFileChange }) => {
  const fileLabel = file ? file.name : "No file selected";
  return (
    <div className="flex flex-col space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <label
        htmlFor={name}
        className={`cursor-pointer border-2 border-dashed rounded-lg p-3 
        ${file ? "border-green-400 bg-green-50" : "border-gray-300 bg-white"} 
        hover:border-teal-500 transition`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Upload className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-semibold text-teal-700">
              {file ? "Uploaded" : "Click to Upload"}
            </span>
          </div>
          <span className="text-xs truncate max-w-[50%] opacity-70">{fileLabel}</span>
        </div>
      </label>

      <input
        id={name}
        type="file"
        name={name}
        onChange={onFileChange}
        accept=".pdf,.jpeg,.jpg"
        className="hidden"
      />
    </div>
  );
};

const SectionHeader = ({ title, icon: Icon, sectionName, isOpen, onClick }) => (
  <div
    onClick={() => onClick(sectionName)}
    className="flex justify-between items-center p-4 cursor-pointer bg-teal-50 hover:bg-teal-100 shadow-sm border border-teal-200 rounded-xl mb-4"
  >
    <h2 className="text-xl font-bold text-teal-800 flex items-center">
      <Icon className="w-5 h-5 mr-3 text-teal-600" />
      {title}
    </h2>
    {isOpen ? <ChevronUp className="w-5 h-5 text-teal-600" /> : <ChevronDown className="w-5 h-5 text-teal-600" />}
  </div>
);

// =========================================================
// MAIN BAND VERIFICATION COMPONENT (MERGED)
// =========================================================

export default function BandVerification() {
  // Existing states
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // ---------------- FORM STATE ----------------
  const initialFormData = {
    email: "", telephone: "", parentTel: "", parentID: "",
    kcpeIndex: "", kcpeYear: "", kcseIndex: "", kcseYear: "",
    employmentStatus: "", occupationDetail: "", monthlyIncome: 0, numDependents: 1,
    dwellingType: "", landOwnership: "", hasVehicle: "No",
    isOrphan: "No", disabilityStatus: "No", feeSource: "", hasFeeArrears: "No",
    passportPhoto: null, admissionLetter: null, birthCertificate: null,
    deathCertificate: null, sponsorshipLetter: null, parentIDCopy: null,
    utilityBill: null, incomeProof: null, chiefsLetter: null,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [openSection, setOpenSection] = useState("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorOccurred, setErrorOccurred] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({ ...p, [name]: type === "radio" ? value : value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((p) => ({ ...p, [name]: files[0] || null }));
  };

  const toggleSection = (sec) => setOpenSection(openSection === sec ? "" : sec);

  // ==========================================================
  // SUBMIT + AI SIMULATION
  // ==========================================================

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    // Convert formData to FormData for file upload
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      // Only append if value is not null or undefined
      if (value !== null && value !== undefined) {
        data.append(key, value);
      }
    });

    // Send to Cloud Function
    const result = await submitToCloudFunction(data);

    // Result from backend
    setAnalysisResult(result);
  } catch (error) {
    setErrorOccurred(true)
  }
  setIsSubmitting(false);
};


  const isOrphanRequired = formData.isOrphan === "Yes";
  const isSponsorRequired = formData.feeSource === "Full Sponsor";

  // ==========================================================
  // RENDER
  // ==========================================================

  return <div>
    {errorOccurred ? (
      <Banding />   // <-- Your error UI
    ) : (
      (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-16">
        {!analysisResult ? (
          <>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Band Verification</h1>
            <p className="text-slate-600 mb-8">
              Complete the financial assessment form and upload verification documents.
              Our AI will compute your Financial Reality Score.
            </p>

            {/* ======= NEW MERGED FORM ======= */}
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border">

              {/* SECTION 1 */}
              <SectionHeader title="1. Personal & Academic Information"
                icon={User} sectionName="personal" isOpen={openSection === "personal"} onClick={toggleSection} />
              {openSection === "personal" && (
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <InputField label="Email" name="email" icon={Mail} required value={formData.email} onChange={handleChange} />
                  <InputField label="Phone" name="telephone" icon={Phone} required value={formData.telephone} onChange={handleChange} />
                  <InputField label="KCPE Index" name="kcpeIndex" icon={BookOpen} required value={formData.kcpeIndex} onChange={handleChange} />
                  <SelectField label="KCPE Year" name="kcpeYear" required value={formData.kcpeYear}
                    onChange={handleChange} icon={Calendar}
                    options={[{ label: "Select Year", value: "", disabled: true },
                    ...academicYears.map((y) => ({ label: y, value: y }))]} />
                  <InputField label="KCSE Index" name="kcseIndex" icon={BookOpen} required value={formData.kcseIndex} onChange={handleChange} />
                  <SelectField label="KCSE Year" name="kcseYear" required value={formData.kcseYear}
                    onChange={handleChange} icon={Calendar}
                    options={[{ label: "Select Year", value: "", disabled: true },
                    ...academicYears.map((y) => ({ label: y, value: y }))]} />
                </div>
              )}

              {/* SECTION 2 */}
              <SectionHeader title="2. Financial & Household Details"
                icon={DollarSign} sectionName="financial" isOpen={openSection === "financial"} onClick={toggleSection} />

              {openSection === "financial" && (
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <SelectField label="Employment Status" name="employmentStatus" required value={formData.employmentStatus}
                    onChange={handleChange} icon={User}
                    options={[
                      { label: "Select Status", value: "", disabled: true },
                      { label: "Employed", value: "Employed" },
                      { label: "Self-Employed", value: "Self-Employed" },
                      { label: "Unemployed", value: "Unemployed" },
                    ]} />

                  <InputField label="Occupation Detail" name="occupationDetail" icon={User} required value={formData.occupationDetail} onChange={handleChange} />
                  <InputField label="Monthly Income" name="monthlyIncome" type="number" icon={DollarSign} required value={formData.monthlyIncome} onChange={handleChange} />
                  <InputField label="Number of Dependents" name="numDependents" type="number" required value={formData.numDependents} onChange={handleChange} />
                </div>
              )}

              {/* SECTION 3 */}
              <SectionHeader title="3. Vulnerability Indicators"
                icon={Heart} sectionName="vulnerability" isOpen={openSection === "vulnerability"} onClick={toggleSection} />

              {openSection === "vulnerability" && (
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Orphan Status</label>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-2">
                        <input type="radio" name="isOrphan" value="Yes" onChange={handleChange} /> Yes
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" name="isOrphan" value="No" onChange={handleChange} defaultChecked /> No
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Disability Present?</label>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-2">
                        <input type="radio" name="disabilityStatus" value="Yes" onChange={handleChange} /> Yes
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" name="disabilityStatus" value="No" defaultChecked onChange={handleChange} /> No
                      </label>
                    </div>
                  </div>

                  <SelectField
                    label="Fee Source (High School)"
                    name="feeSource"
                    required
                    value={formData.feeSource}
                    onChange={handleChange}
                    icon={DollarSign}
                    options={[
                      { label: "Select Source", value: "", disabled: true },
                      { label: "Parents", value: "Parents" },
                      { label: "Partial Aid", value: "Partial Aid" },
                      { label: "Full Sponsor", value: "Full Sponsor" },
                    ]}
                  />
                </div>
              )}

              {/* SECTION 4 DOCUMENTS */}
              <SectionHeader title="4. Required Documents" icon={Upload}
                sectionName="documents" isOpen={openSection === "documents"} onClick={toggleSection} />

              {openSection === "documents" && (
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <FileUploadField label="Passport Photo" name="passportPhoto" file={formData.passportPhoto} onFileChange={handleFileChange} required />
                  <FileUploadField label="Admission Letter" name="admissionLetter" file={formData.admissionLetter} onFileChange={handleFileChange} required />
                  <FileUploadField label="Birth Certificate" name="birthCertificate" file={formData.birthCertificate} onFileChange={handleFileChange} required />

                  <FileUploadField label="Parent ID Copy" name="parentIDCopy" file={formData.parentIDCopy} onFileChange={handleFileChange} required />
                  <FileUploadField label="Utility Bill" name="utilityBill" file={formData.utilityBill} onFileChange={handleFileChange} required />
                  <FileUploadField label="Income Proof" name="incomeProof" file={formData.incomeProof} onFileChange={handleFileChange} required />
                  <FileUploadField label="Chief's Letter" name="chiefsLetter" file={formData.chiefsLetter} onFileChange={handleFileChange} required />

                  {/* Conditional */}
                  <FileUploadField label="Death Certificate" name="deathCertificate" required={isOrphanRequired} file={formData.deathCertificate} onFileChange={handleFileChange} />
                  <FileUploadField label="Sponsorship Letter" name="sponsorshipLetter" required={isSponsorRequired} file={formData.sponsorshipLetter} onFileChange={handleFileChange} />
                </div>
              )}

              {/* SUBMIT */}
              <div className="pt-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white h-12 text-lg font-semibold"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <Loader className="w-5 h-5 animate-spin" />
                      Submitting...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Submit For AI Analysis
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </>
        ) : (
          // ================================================
          // AI RESULTS SCREEN (UNCHANGED FROM ORIGINAL)
          // ================================================
          <Card className="border-2 border-primary">
            <CardHeader>
              <CardTitle>Analysis Complete</CardTitle>
              <CardDescription>Your documents have been analyzed</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Score */}
              <p className="text-3xl font-bold text-primary">
                Financial Reality Score: {analysisResult.financialRealityScore}/10
              </p>

              <p className="text-lg mt-2">
                Recommended Band: <strong>{analysisResult.recommendedBand}</strong>
              </p>

              {analysisResult.flaggedForAppeal && (
                <div className="bg-yellow-100 p-4 mt-4 rounded">
                  <AlertTriangle className="w-6 h-6 text-yellow-700" />
                  <p className="text-yellow-800 font-semibold mt-2">
                    Your case is flagged for appeal.
                  </p>
                </div>
              )}

              <h3 className="font-bold mt-6">Key Findings</h3>
              <ul className="list-disc ml-6 mt-2">
                {analysisResult.findings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <Button
                className="mt-8"
                onClick={() => setAnalysisResult(null)}
              >
                Start New Verification
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  ))}
  </div>
}

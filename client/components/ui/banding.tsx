export function Banding(){
    return (<div className="max-w-3xl mx-auto bg-white shadow-sm rounded-xl p-8 space-y-8 border border-gray-200">

  <div>
    <h2 className="text-2xl font-bold text-teal-600">AI Banding Analysis Results</h2>
    <p className="text-gray-500">Based on your submitted documents and financial information.</p>
  </div>

  <hr className="border-gray-200" />

  <div className="space-y-2">
    <h3 className="text-gray-800 font-semibold">Financial Reality Score</h3>

    <p className="text-4xl font-bold text-teal-600">
      7.8 <span className="text-gray-500 text-base">/ 10</span>
    </p>

    <div className="w-full h-2 bg-gray-200 rounded">
      <div className="h-2 bg-teal-600 rounded"></div>
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    
    <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
      <p className="text-xs uppercase text-gray-500">Official Band</p>
      <p className="text-xl font-bold text-gray-800 mt-1">Band 4</p>
    </div>

    <div className="border border-teal-300 rounded-lg p-4 bg-teal-50">
      <p className="text-xs uppercase text-teal-600 font-medium">AI Recommended Band</p>
      <p className="text-xl font-bold text-teal-700 mt-1">Band 2</p>
    </div>

  </div>

  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
    <h4 className="font-semibold text-yellow-800 flex items-center gap-2">
      ⚠ Appeal Suggested
    </h4>
    <p className="text-yellow-700 text-sm mt-1">
      The AI analysis suggests the current band may be incorrect.
      We recommend filing an appeal with supporting documents.
    </p>
  </div>

  <div>
    <h3 className="text-gray-800 font-semibold">AI Confidence Level</h3>
    <p className="text-3xl font-bold text-teal-600 mt-1">94%</p>
  </div>

  <div>
    <h3 className="text-gray-800 font-semibold mb-2">Key Findings</h3>
    <ul className="list-disc pl-6 text-gray-700 space-y-1">
      <li>MPESA statements show consistent income of <strong>15,000–20,000 KES</strong>.</li>
      <li>Utility bill confirms residence in <strong>Nairobi CBD</strong>.</li>
      <li>Chief’s letter verifies low-income household status.</li>
      <li>Documents contradict original <strong>Band 4</strong> assignment.</li>
    </ul>
  </div>

</div>
)
}
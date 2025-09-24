import React from "react";

const TrainingAcknowledgement = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-3xl border-4 border-gray-300">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Acknowledgement of Training Completion
        </h1>

        <p className="text-lg mb-4">
          This is to certify that <span className="font-semibold">[Participant’s Full Name]</span>, 
          <span className="italic"> [Designation / Department]</span>, has successfully completed 
          the training program on:
        </p>

        <h2 className="text-2xl font-semibold text-center my-4 text-blue-700">
          E-Commerce Website Development
        </h2>

        <p className="text-base text-gray-700 mb-4">
          <strong>Description:</strong> A fully functional e-commerce website with product listing, 
          cart functionality, and checkout.
        </p>

        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-2">Topics Covered:</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>React Router</li>
            <li>Redux (State Management)</li>
            <li>Axios for API Requests</li>
            <li>Context API</li>
            <li>useState & useEffect</li>
            <li>Lazy Loading</li>
            <li>Error Boundaries</li>
            <li>Form Validation</li>
          </ul>
        </div>

        <p className="text-gray-700 mb-8">
          The participant acknowledges that they have received and understood the training 
          content and commits to applying the acquired knowledge and skills in practical work.
        </p>

        <div className="grid grid-cols-2 gap-10 mt-8">
          <div>
            <p className="font-semibold">Trainer/Facilitator</p>
            <div className="h-12 border-b border-gray-400 mb-2"></div>
            <p>Name: ________________________</p>
            <p>Date: ________________________</p>
          </div>
          <div>
            <p className="font-semibold">Participant</p>
            <div className="h-12 border-b border-gray-400 mb-2"></div>
            <p>Name: ________________________</p>
            <p>Date: ________________________</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingAcknowledgement;

"use client";

import React, { useState } from "react";
import {getVotingContract} from "../utils/voting";
import { Vote, PlusCircle, Trophy, UserPlus } from "lucide-react";
export default function Home() {
 const [electionId, setElectionId] = useState("");
 const [candidateName, setCandidateName] = useState("");
 const [voteCandidateId, setVoteCandidateId] = useState("");
 const [winnerName, setWinnerName] = useState("");
 const [winnerVoteCount, setWinnerVoteCount] = useState("");
 const [createelectionId, setCreateElectionId] = useState("");
 /////////////////////////////////////////////////////////////////
const handleCreateElection = async () => {
  const Contract = await getVotingContract();
  if (!Contract) {
    alert("Contract not initialized.");
    return;
  }
  try {
    const tx = await Contract.createElection("New Election", 3600);
    const receipt = await tx.wait();
    const createdEvent = receipt.events?.find(
      (e: any) => e.event === "ElectionCreated"
    );
    if (createdEvent && createdEvent.args && createdEvent.args[0]) {
      const newElectionId = createdEvent.args[0].toString();
      setCreateElectionId(newElectionId);
      alert(`Election created with ID: ${newElectionId}`); // ✅ backticks added
    } else {
      alert("ElectionCreated event not found in transaction receipt.");
    }
  } catch (err) {
    console.error("Error creating election:", err);
    alert("Failed to create election. See console for details.");
  }
};

/////////////////////handleAddCandidate///////////////////////////////
const handleAddCandidate = async () => {
  const Contract = await getVotingContract();
  if(Contract&& electionId){
    try{
      const tx = await Contract.addCandidate(electionId,candidateName);
      await tx.wait();
      alert("Candidate added successfully");
    }catch(err){
      console.error("Error adding candidate:", err);
      alert("Failed to add candidate. See console for details.");
    }
  }
}
//////////////////////haandleVoteCandidate///////////////////////////////
const handlevote=async()=>{
  const Contract = await getVotingContract();
  if(Contract && electionId && voteCandidateId){
    try{
      const tx = await Contract.vote(electionId,voteCandidateId);
      await tx.wait();
      alert("Vote cast successfully");
    }catch(err){
      console.error("Error casting vote:", err);
      alert("Failed to cast vote. See console for details.");
    }
  }
}
//////////////////////handleGetWinner///////////////////////////////
const handleGetWinner=async()=>{
  const Contract = await getVotingContract();
  if(Contract && electionId){
    try{
      const [name,voteCount] = await Contract.getWinner(electionId);
      setWinnerName(name);
      setWinnerVoteCount(voteCount.toString());
      alert(`Winner: ${name} with ${voteCount} votes`);
    }catch(err){
      console.error("Error getting winner:", err);
      alert("Failed to get winner. See console for details.");
    }
  }
}
///////////////////////////////////////////////////////
return(
 <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Vote className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">Decentralized Voting Platform</h1>
          </div>
          <p className="mt-2 text-sm text-gray-600">Secure, transparent, and blockchain-powered elections</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Create Election Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <PlusCircle className="w-6 h-6 text-indigo-600" />
              <h2 className="text-xl font-semibold text-gray-800">Create New Election</h2>
            </div>
            <p className="text-sm text-gray-600 mb-4">Start a new election with a 1-hour voting period</p>
            <button
              onClick={handleCreateElection}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Create Election
            </button>
            {createelectionId && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <span className="font-semibold">Election ID:</span> {createelectionId}
                </p>
              </div>
            )}
          </div>

          {/* Add Candidate Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <UserPlus className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-800">Add Candidate</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Election ID
                </label>
                <input
                  type="text"
                  value={electionId}
                  onChange={(e) => setElectionId(e.target.value)}
                  placeholder="Enter election ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Candidate Name
                </label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="Enter candidate name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                />
              </div>
              <button
                onClick={handleAddCandidate}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Add Candidate
              </button>
            </div>
          </div>

          {/* Cast Vote Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Vote className="w-6 h-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-800">Cast Your Vote</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Election ID
                </label>
                <input
                  type="text"
                  value={electionId}
                  onChange={(e) => setElectionId(e.target.value)}
                  placeholder="Enter election ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Candidate ID
                </label>
                <input
                  type="text"
                  value={voteCandidateId}
                  onChange={(e) => setVoteCandidateId(e.target.value)}
                  placeholder="Enter candidate ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                />
              </div>
              <button
                onClick={handlevote}
                className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                Submit Vote
              </button>
            </div>
          </div>

          {/* Get Winner Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <h2 className="text-xl font-semibold text-gray-800">View Winner</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Election ID
                </label>
                <input
                  type="text"
                  value={electionId}
                  onChange={(e) => setElectionId(e.target.value)}
                  placeholder="Enter election ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                />
              </div>
              <button
                onClick={handleGetWinner}
                className="w-full bg-yellow-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-yellow-700 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
              >
                Get Winner
              </button>
              {winnerName && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-900 font-semibold mb-1">
                    🏆 Winner: {winnerName}
                  </p>
                  <p className="text-sm text-yellow-800">
                    Vote Count: {winnerVoteCount}
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">
            Powered by blockchain technology • Secure & Transparent Voting
          </p>
        </div>
      </footer>
    </div>
);
///////////////////////////////////////////////////////
}
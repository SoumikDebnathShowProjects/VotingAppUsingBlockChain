// Import specific classes from 'ethers' instead of the global object
import { BrowserProvider, Contract } from "ethers";
import Voting from "../../artifacts/contracts/Voting.sol/Voting.json";

export const getVotingContract = async () => {
    // Check if the Ethereum provider (like MetaMask) is available
    if (typeof window.ethereum !== "undefined") {
        try {
            // Use BrowserProvider, the v6 replacement for Web3Provider
            const provider = new BrowserProvider(window.ethereum);
            
            // Get the signer. This will automatically prompt the user 
            // to connect their wallet if they aren't already.
            // This replaces the explicit `eth_requestAccounts` call.
            const signer = await provider.getSigner();
            
            const contractAddress = "0x97612CcdeCae1783eD2ae8DBC644CAe9B0a387Aa";
            
            // Instantiate the contract using the imported Contract class
            const contract = new Contract(contractAddress, Voting.abi, signer);
            
            return contract;
            
        } catch (error) {
            // Handle errors, e.g., if the user rejects the connection
            console.error("Error connecting to wallet or loading contract:", error);
            alert("Failed to connect wallet. Please make sure MetaMask is installed and configured.");
            return null; // Return null or throw error as appropriate
        }
    } else {
        // Handle the case where MetaMask (or any provider) is not installed
        alert("Please install MetaMask to use this application.");
        return null;
    }
}
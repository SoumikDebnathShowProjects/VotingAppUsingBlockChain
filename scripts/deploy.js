const hre=require("hardhat");
async function main(){
  //get contract factory
  const Voting=await hre.ethers.getContractFactory("Voting");

  //Deploy the contract
  console.log("Deploying VotingApp contract...");
  const voting=await Voting.deploy();

  //wait for the contract to be deployed
  await voting.waitForDeployment();

 console.log("VotingApp deployed to:", await voting.getAddress());

}

//run the deployment
main().then(()=>process.exit(0).catech((error)=>{
  console.error(error);
  process.exit(1);
}));
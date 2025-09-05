
module.exports = async function () {
  const hello = await Hello.deployed();
  const abi = hello.abi;
  const bytecode = hello.bytecode;
  console.log("ABI: ", abi);
  console.log("Bytecode: ", bytecode);
}
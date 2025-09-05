module.exports = async function (callback) {
    try {
      const accounts = await web3.eth.getAccounts()
  
      console.log("=== 默认账户列表 ===")
      for (let i = 0; i < accounts.length; i++) {
        const balance = await web3.eth.getBalance(accounts[i])
        console.log(`Account[${i}] ${accounts[i]} : ${web3.utils.fromWei(balance, "ether")} ETH`)
      }
  
      console.log("\n=== 发起转账：accounts[0] -> accounts[1], 金额 1 ETH ===")
      await web3.eth.sendTransaction({
        from: accounts[0],
        to: '0x1403992C7A17E1978d1D3e31d58C9729A0679cB0',
        value: web3.utils.toWei("50", "ether")
      })
  
      const balance0 = await web3.eth.getBalance(accounts[0])
      const balance1 = await web3.eth.getBalance('0x1403992C7A17E1978d1D3e31d58C9729A0679cB0')
    //   const balance1 = await web3.eth.getBalance(accounts[1])
  
      console.log("\n=== 转账后余额 ===")
      console.log(`Account[0]: ${web3.utils.fromWei(balance0, "ether")} ETH`)
      console.log(`Account[1]: ${web3.utils.fromWei(balance1, "ether")} ETH`)
  
      callback()
    } catch (err) {
      callback(err)
    }
  }
  
module.exports = async function (callback) {
    try {
      const accounts = await web3.eth.getAccounts()
  
      console.log("=== 默认账户列表 ===")
      for (let i = 0; i < accounts.length; i++) {
        const balance = await web3.eth.getBalance(accounts[i])
        console.log(`Account[${i}] ${accounts[i]} : ${web3.utils.fromWei(balance, "ether")} ETH`)
      }
  
      callback()
    } catch (err) {
      callback(err)
    }
  }
  
require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
  console.log("🚀 Iniciando script...");

  // 1. Gerar nova carteira
  const wallet = ethers.Wallet.createRandom();
  console.log("✅ Nova carteira gerada:");
  console.log("Endereço:", wallet.address);
  console.log("Chave privada:", wallet.privateKey);

  // 2. Configurar provider BSC testnet
  const providerUrl = "https://data-seed-prebsc-1-s1.binance.org:8545/";
  const provider = new ethers.Provider(providerUrl); // Correção aqui

  // 3. Conta que vai enviar os 20 BNB
  const senderPrivateKey = process.env.SENDER_PRIVATE_KEY;
  if (!senderPrivateKey) {
    throw new Error(
      "⚠️ Defina SENDER_PRIVATE_KEY no .env com a chave privada da conta que enviará os BNB."
    );
  }

  const senderWallet = new ethers.Wallet(senderPrivateKey, provider);
  console.log("✅ Carteira remetente carregada:", senderWallet.address);

  // 4. Criar transação para enviar 20 BNB
  const gasPrice = await provider.getFeeData(); // ethers v6
  const tx = {
    to: wallet.address,
    value: ethers.parseEther("20.0"),
    gasLimit: 21000n,
    maxFeePerGas: gasPrice.maxFeePerGas ?? ethers.parseUnits("5", "gwei"),
    maxPriorityFeePerGas: gasPrice.maxPriorityFeePerGas ?? ethers.parseUnits("2", "gwei"),
  };

  console.log("⏳ Enviando 20 BNB para a nova carteira...");

  // 5. Enviar transação
  try {
    const txResponse = await senderWallet.sendTransaction(tx);
    console.log("📤 Transação enviada. Hash:", txResponse.hash);

    // 6. Esperar confirmação
    const receipt = await txResponse.wait();
    console.log("✅ Transação confirmada no bloco", receipt.blockNumber);

    // 7. Verificar saldo da nova carteira
    const balance = await provider.getBalance(wallet.address);
    console.log("💰 Saldo da nova carteira:", ethers.formatEther(balance), "BNB");
  } catch (error) {
    console.error("❌ Erro ao enviar transação:", error);
  }
}

main()
  .then(() => console.log("🎉 Script finalizado com sucesso."))
  .catch((err) => {
    console.error("❌ Erro no script:", err);
    process.exit(1);
  });


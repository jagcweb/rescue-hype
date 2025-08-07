// === IMPORTA LIBRERÍA ETHER.JS ===
import { ethers } from "ethers";

// === CONFIGURA EL PROVEEDOR DE LA RED HYPERLIQUID (HYPEREVM) ===
// No es necesario ENS en Hyperliquid, así que se deja como null.
const provider = new ethers.JsonRpcProvider("https://rpc.hyperliquid.xyz/evm", {
  name: "hyperevm",
  chainId: 999,
  ensAddress: null,
});

//TODO: mover to env variables

// === CLAVE PRIVADA DE LA WALLET COMPROMETIDA O DE ORIGEN ===
// ⚠️ ¡IMPORTANTE! Cambia esta clave por la tuya.
// ⚠️ NO compartas tu private key públicamente.
const privateKey = "PRIVATE_KEY"; // <-- TU PRIVATE KEY

// === CREA LA WALLET CONECTADA AL PROVEEDOR ===
const wallet = new ethers.Wallet(privateKey, provider);

// === DIRECCIÓN DE DESTINO DONDE SE ENVIARÁN LOS FONDOS ===
// Usa aquí tu dirección segura o multisig si lo estás rescatando
const DESTINO = "WALLET_DESTINO";

// === FUNCIÓN PARA INTENTAR RETIRAR FONDOS SI HAY SUFICIENTE GAS ===
async function tryWithdraw() {
  try {
    // 1. Obtener saldo de la wallet
    const balance = await provider.getBalance(wallet.address);
    console.log(`Balance HYPE nativo: ${ethers.formatUnits(balance, 18)} HYPE`);

    // 2. Obtener el gasPrice actual de la red
    let gasPrice = null;
    try {
      gasPrice = await provider.getGasPrice();
      console.log("Gas Price obtenido de la red:", gasPrice?.toString());
    } catch {
      // 3. Si falla, usar un gas price por defecto (20 gwei)
      gasPrice = ethers.parseUnits("20", "gwei");
      console.log("Gas Price fijo usado:", gasPrice.toString());
    }

    // 4. Calcular el coste de gas para una transacción simple
    const gasLimit = 21000n;
    const gasCost = gasLimit * gasPrice;

    // 5. Si hay suficiente balance, enviar todo menos el coste de gas
    if (balance > gasCost) {
      const amountToSend = balance - gasCost;

      console.log(`Enviando ${ethers.formatUnits(amountToSend, 18)} HYPE a ${DESTINO}...`);

      const tx = await wallet.sendTransaction({
        to: DESTINO,
        value: amountToSend,
        gasLimit,
        gasPrice,
      });

      console.log("Tx enviada:", tx.hash);
      await tx.wait();
      console.log("Tx confirmada ✅");
    } else {
      console.log("⚠️ No hay saldo suficiente para cubrir el gas.");
    }
  } catch (error) {
    console.error("❌ Error en tryWithdraw:", error);
  }
}

// === INICIO DEL SCRIPT: INTENTA RETIRAR CADA 0.5 SEGUNDOS ===
// Ideal para interceptar fondos antes de que un bot los drene.
console.log(`🔄 Monitoreando wallet cada 0.5 segundos...`);
setInterval(tryWithdraw, 500);

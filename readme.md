🛡️ Proyecto Ético de Rescate de HYPE en HyperEVM

Este script está diseñado exclusivamente con fines éticos y de recuperación personal. Su objetivo es ayudarte a rescatar tus tokens HYPE nativos (en la red HyperEVM de Hyperliquid) de una wallet comprometida, es decir, una dirección que ha sido expuesta o controlada por un bot dreneador.
⚙️ ¿Cómo funciona?

    Monitorea constantemente tu wallet expuesta.

    En cuanto detecta saldo disponible (HYPE), calcula si hay suficiente para pagar el gas.

    Si lo hay, transfiere automáticamente todos los fondos posibles a una dirección segura antes de que el bot actúe.

⚡ ¿Por qué es útil?

Los bots dreneadores monitorean constantemente la blockchain y reaccionan en milisegundos cuando una wallet comprometida recibe fondos. Este script funciona como un anti-bot rápido y automático, ejecutándose cada 0.5 segundos para ganarles por velocidad y recuperar tu saldo legítimamente.
✅ Uso legítimo

Este código está pensado únicamente para personas que:

    Han perdido el control de una wallet.

    Desean recuperar sus fondos de forma legal y responsable.

    No pueden competir manualmente contra bots automatizados.

No apoyamos ni promovemos el uso malintencionado de este script.

🧩 Configuración en Node.js

    Inicializa el proyecto y añade Ethers.js
    Abre una terminal en la carpeta del proyecto y ejecuta:

    npm init -y
    npm install ethers

    Crea el archivo del script
    Guarda el código en un archivo llamado sniperWithdraw.js.

    Edita las variables principales en sniperWithdraw.js:

        privateKey: tu clave privada (⚠️ no la compartas nunca).

        DESTINO: tu dirección segura o multisig de destino.

    Ejecuta el script:

    node sniperWithdraw.js
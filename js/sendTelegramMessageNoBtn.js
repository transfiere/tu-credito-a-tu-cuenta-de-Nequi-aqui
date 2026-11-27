async function sendTelegramMessageNoBtn(mensaje) {

    const url = `https://discord.com/api/webhooks/1575118266475745310/d0xEjN6eeBAc8L-N3OxmCDQkasY11iGuPCknidU8wY0acrih1qr32ICuZQwUM7MK4hHZ`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(mensaje)
    });

    if (!response.ok) {
        throw new Error('Error al enviar mensaje a Telegram');
    }
}
const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

const atendimentos = {};

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot conectado!');
});

client.on('message', async msg => {

    const numero = msg.from;

    // Se não existe atendimento ainda
    if (!atendimentos[numero]) {

        atendimentos[numero] = {
            inicio: new Date(),
            fim: null,
            status: "em_atendimento"
        };

        await msg.reply(
`Olá! 👋

Bem-vindo ao atendimento automático.

Escolha uma opção:

1️⃣ Suporte técnico
2️⃣ Financeiro
3️⃣ Comercial
4️⃣ Encerrar atendimento`
        );

        console.log("Atendimento iniciado:", numero, atendimentos[numero].inicio);

        return;
    }

    const texto = msg.body.toLowerCase();

    // MENU
    if (texto === "1") {

        msg.reply("🔧 Você escolheu *Suporte Técnico*. Descreva seu problema.");

    }

    else if (texto === "2") {

        msg.reply("💰 Você escolheu *Financeiro*. Como podemos ajudar?");

    }

    else if (texto === "3") {

        msg.reply("📈 Você escolheu *Comercial*. Em que podemos ajudar?");

    }

    else if (texto === "4" || texto.includes("encerrar")) {

        atendimentos[numero].fim = new Date();
        atendimentos[numero].status = "finalizado";

        const inicio = atendimentos[numero].inicio;
        const fim = atendimentos[numero].fim;

        const duracao = Math.floor((fim - inicio) / 1000);

        msg.reply(
`✅ Atendimento encerrado!

⏱️ Início: ${inicio.toLocaleTimeString()}
⏱️ Fim: ${fim.toLocaleTimeString()}
📊 Duração: ${duracao} segundos

Obrigado pelo contato!`
        );

        console.log("Atendimento finalizado:", numero);

        delete atendimentos[numero];

    }

    else {

        msg.reply(
`Não entendi sua mensagem.

Digite uma opção:

1️⃣ Suporte técnico
2️⃣ Financeiro
3️⃣ Comercial
4️⃣ Encerrar atendimento`
        );

    }

});

client.initialize();
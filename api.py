from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/mensagem", methods=["POST"])
def receber_mensagem():
    dados = request.json

    usuario = dados.get("usuario")
    mensagem = dados.get("mensagem")

    print(f"Mensagem recebida de {usuario}: {mensagem}")

    # aqui você pode colocar IA, banco de dados, automação etc
    resposta = f"Python recebeu sua mensagem: {mensagem}"

    return jsonify({
        "resposta": resposta
    })


app.run(port=5000)
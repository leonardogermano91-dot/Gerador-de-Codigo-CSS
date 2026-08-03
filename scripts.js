let botao = document.querySelector(".botao-gerar")
let chave = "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"
let endereco = "https://api.groq.com/openai/v1/chat/completions"



async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer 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 `
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            "messages": [
                {
                    role: "system",
                    content: "Voce é um gerador de codigo HTML e CSS.Responda somente com codigo puro. Nunca use ou aplicaçães.Formato : primeiro <style> com o CSS , depois o HTML. Siga EXATAMENTE  o que usuario pedir.Se pedir algo quincando, use translatey no @keyframes. Se pedir algo .girado ou pulando ,use rotate ."
                },
                {
                    role: "user",
                    content: `${textoUsuario}`
                }

            ]
        })
    })

    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
    
    
    blocoCodigo.textContent = resultado
    resultadoCodigo.srcdoc = resultado
    
    

}




botao.addEventListener("click", gerarCodigo)











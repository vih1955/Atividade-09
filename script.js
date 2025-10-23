// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", function() {
    // Adiciona o listener de evento ao botão de calcular
    document.getElementById("calcularBtn").addEventListener("click", function() {
        // 1. Obter e converter os valores de input
        const num1 = parseFloat(document.getElementById("num1").value);
        const num2 = parseFloat(document.getElementById("num2").value);
        const operacao = document.getElementById("operacao").value;
        const resultadoDiv = document.getElementById("resultado");

        // 2. Validação básica de input
        if (isNaN(num1) || isNaN(num2)) {
            Swal.fire({
                icon: 'error',
                title: 'Erro de Input',
                text: 'Por favor, digite dois números válidos.',
            });
            resultadoDiv.style.display = 'none'; // Oculta o resultado anterior
            return;
        }

        let resultado;
        let simbolo;

        // 3. Lógica do Cálculo
        if (operacao === "multiplicacao") {
            resultado = num1 * num2;
            simbolo = '*';
        } else if (operacao === "divisao") {
            // Tratamento de Erro: Divisão por Zero
            if (num2 === 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Erro!',
                    text: 'Não é possível dividir por zero.',
                });
                resultadoDiv.style.display = 'none'; // Oculta o resultado
                return;
            }
            resultado = num1 / num2;
            simbolo = '/';
        } else {
             // Caso a operação não esteja mapeada (improvável com o <select>)
            Swal.fire({
                icon: 'error',
                title: 'Erro Interno',
                text: 'Operação inválida selecionada.',
            });
            resultadoDiv.style.display = 'none'; 
            return;
        }
        
        // 4. Exibir o Resultado na Tela
        const resultadoFormatado = resultado.toFixed(2); // Formata para 2 casas decimais
        resultadoDiv.textContent = `${num1} ${simbolo} ${num2} = ${resultadoFormatado}`;
        resultadoDiv.style.display = 'block'; // Torna a div visível

        // 5. Exibir o SweetAlert de Sucesso
        Swal.fire({
            icon: 'success',
            title: 'Cálculo realizado com sucesso!',
            text: `O resultado é: ${resultadoFormatado}`,
            timer: 3000, // Alerta desaparece após 3 segundos
            showConfirmButton: false
        });
    });
});
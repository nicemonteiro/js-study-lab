let peso = 116.8;
let altura = 1.67;

let IMC = peso / (altura * altura);
let condicao = "";
let imcAlvo = 0; // Meta do "próximo degrau"

// --- 1. CLASSIFICAÇÃO E PRÓXIMO DEGRAU ---
if (IMC < 18.5) {
    condicao = "abaixo do peso";
} else if (IMC <= 25) {
    condicao = "peso normal";
} else if (IMC <= 30) {
    condicao = "obesidade moderada";
    imcAlvo = 25; // Próximo degrau: Normal
} else if (IMC <= 40) {
    condicao = "obesidade severa";
    imcAlvo = 30; // Próximo degrau: Moderada
} else {
    condicao = "obesidade mórbida ou grave";
    imcAlvo = 40; // Próximo degrau: Severa
}

console.log("Sua condição é " + condicao + " com IMC de " + IMC.toFixed(2));
console.log("---------------------------------------------------");

// --- 2. CÁLCULO DO PRÓXIMO DEGRAU (Meta Curta) ---
if (imcAlvo > 0) {
    let pesoMeta = imcAlvo * (altura * altura);
    let pesoParaPerder = peso - pesoMeta;
    
    console.log("META 1 (Descer de Nível):");
    console.log("Para chegar no nível anterior (IMC " + imcAlvo + "), sua meta é: " + pesoMeta.toFixed(2) + " kg.");
    console.log("Falta eliminar: " + pesoParaPerder.toFixed(2) + " kg.");
}

// --- 3. CÁLCULO DA META FINAL (O Sonho Dourado) ---
// Só mostramos isso se a pessoa estiver ACIMA do peso normal (IMC > 25)
// E se o "próximo degrau" já não for 25 (pra não repetir texto à toa)
if (IMC > 25 && imcAlvo !== 25) {
    
    let imcIdeal = 25; // O teto do normal
    let pesoIdeal = imcIdeal * (altura * altura);
    let diferencaTotal = peso - pesoIdeal;

    console.log("---------------------------------------------------");
    console.log("META FINAL (Chegar no Peso Normal):");
    console.log("Para ter um IMC de 25, seu peso deve ser: " + pesoIdeal.toFixed(2) + " kg.");
    console.log("Total total a eliminar: " + diferencaTotal.toFixed(2) + " kg.");
}
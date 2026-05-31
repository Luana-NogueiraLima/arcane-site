function enviarWhatsApp(){

    let nome =
    document.getElementById("nome").value;

    let personagem =
    document.getElementById("personagem").value;

    let mensagem =
    document.getElementById("mensagem").value;

    let texto =
    "Olá! Meu nome é " + nome +
    ". Meu personagem favorito é " +
    personagem +
    ". " + mensagem;

    let numero = "5581999999999";

    let url =
    "https://wa.me/" +
    numero +
    "?text=" +
    encodeURIComponent(texto);

    window.open(url, "_blank");
}
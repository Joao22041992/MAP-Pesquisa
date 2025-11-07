// Variáveis globais para serem acessadas por ambas as funções
let mapa;
let geocoder;
let marcador; // Variável para guardar o marcador e poder removê-lo depois

/**
 * Função que carrega a API do Google Maps dinamicamente.
 * Ela cria uma tag <script> e a insere no final do <body>.
 */
function loadGoogleMapsAPI() {
  const script = document.createElement("script");
  // A variável GOOGLE_MAPS_API_KEY vem do arquivo config.js
  script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap&libraries=marker`;
  script.async = true;
  script.defer = true;
  document.body.appendChild(script);
}

/**
 * Função de callback, executada quando a API do Google Maps é carregada.
 */
function initMap() {
  // Coordenadas iniciais (centro de São Paulo)
  const coordenadasIniciais = { lat: -23.55052, lng: -46.633308 };

  // Instancia o objeto Map no elemento com id="mapa"
  mapa = new google.maps.Map(document.getElementById("mapa"), {
    center: coordenadasIniciais,
    zoom: 12, // Zoom inicial para ver a cidade
  });

  // Instancia o serviço Geocoder
  geocoder = new google.maps.Geocoder();

  console.log("Mapa e Geocoder inicializados com sucesso.");
}

/**
 * Função chamada pelo clique no botão "Buscar".
 */
function buscarLocalizacao() {
  const endereco = document.getElementById("endereco-input").value;

  // Validação simples para garantir que o campo não está vazio
  if (!endereco) {
    alert("Por favor, digite um endereço válido.");
    return;
  }

  // Remove o marcador anterior, se existir
  if (marcador) {
    marcador.setMap(null);
  }

  // Chamada ao serviço Geocoder
  geocoder.geocode({ address: endereco }, (results, status) => {
    // Bloco de análise de status da resposta
    if (status === "OK" && results[0]) {
      const localizacao = results[0].geometry.location;

      // Centraliza o mapa no local encontrado
      mapa.setCenter(localizacao);
      mapa.setZoom(16); // Aumenta o zoom para ver a rua

      // Adiciona um novo marcador no ponto
      marcador = new google.maps.Marker({
        map: mapa,
        position: localizacao,
        title: results[0].formatted_address, // Texto que aparece ao passar o mouse
        animation: google.maps.Animation.DROP, // Animação ao adicionar
      });

      console.log(
        "Local encontrado com sucesso:",
        results[0].formatted_address
      );
    } else {
      // Tratamento de erro
      alert(
        "Não foi possível encontrar o endereço. Verifique o endereço digitado ou tente novamente. Status: " +
          status
      );
      console.error("Erro no Geocoding. Status: " + status);
    }
  });
}

// Inicia o processo carregando a API do Google Maps.
loadGoogleMapsAPI();

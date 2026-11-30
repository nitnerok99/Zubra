
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#090909">
  <title>ZUBRA - Collection</title>
  <link rel="stylesheet" href="./style.css?v=4">
  <script src="./app.js?v=4" defer></script>
</head>
<body>
<header class="topbar">
  <div class="logo">ZUBRA</div>
  <div class="subtitle">ULTIMATE CHARACTER COLLECTION</div>
</header>

<main class="app">
  <nav class="navigation" aria-label="Navigation principale">
    <button type="button" class="nav-button active" data-page="home-page">Accueil</button>
    <button type="button" class="nav-button" data-page="collection-page">Collection</button>
    <button type="button" class="nav-button" data-page="market-page">Marché</button>
  </nav>

  <section id="home-page" class="app-page active">
    <div class="welcome">
      <h1>BOOSTER ZUBRA</h1>
      <p>Ouvre ton booster et découvre tes prochaines cartes.</p>
    </div>

    <div id="booster-section" class="booster-section">
      <div class="booster" id="booster">
        <div class="booster-content">
          <span class="booster-logo">Z</span>
          <h2>ZUBRA</h2>
          <p>CHARACTER PACK</p>
          <span class="booster-count">5 CARTES</span>
        </div>
      </div>
      <button type="button" id="open-booster" class="main-button">OUVRIR LE BOOSTER</button>
    </div>

    <div id="reveal-container" class="hidden">
      <div id="card" class="card">
        <div class="card-inner">
          <div class="card-back">
            <span>Z</span>
            <p>ZUBRA</p>
          </div>
          <

<?php
    // Simulation d'une base de données de produits
    $productId = $_GET['id'] ?? 'inconnu';
    
    // Titre de la page dynamique
    $title = "Produit NutriScope - " . $productId;
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $title; ?> | NutriScope</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #526315;
            --dark: #1a240f;
            --bg: #fcfdf5;
        }
        body {
            font-family: 'Outfit', sans-serif;
            background: var(--bg);
            margin: 0;
            padding: 20px;
            color: var(--dark);
            display: flex;
            justify-content: center;
        }
        .product-card {
            background: white;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.1);
            max-width: 400px;
            width: 100%;
            text-align: center;
        }
        .verified-badge {
            background: #dcfce7;
            color: #166534;
            padding: 8px 15px;
            border-radius: 20px;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-weight: 700;
            font-size: 0.9rem;
            margin-bottom: 20px;
        }
        h1 { font-family: 'Playfair Display', serif; margin-bottom: 10px; }
        .product-id { color: #666; font-size: 0.8rem; margin-bottom: 25px; }
        .product-img {
            width: 100%;
            height: 250px;
            background: #f0f0f0 url('https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600') center/cover;
            border-radius: 15px;
            margin-bottom: 20px;
        }
        .details { text-align: left; margin-top: 20px; border-top: 1px solid #eee; padding-top: 20px; }
        .details-item { margin-bottom: 15px; display: flex; gap: 10px; align-items: center; }
        .details-item i { color: var(--primary); width: 20px; }
        .buy-btn {
            background: var(--primary);
            color: white;
            width: 100%;
            border: none;
            padding: 15px;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1.1rem;
            margin-top: 20px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="product-card">
        <div class="verified-badge">
            <i class="fa-solid fa-certificate"></i> Origine Algérie Certifiée
        </div>
        
        <div class="product-img"></div>
        
        <h1>Fiche Produit Authentique</h1>
        <div class="product-id">ID Certification : <?php echo htmlspecialchars($productId); ?></div>
        
        <div class="details">
            <div class="details-item">
                <i class="fa-solid fa-shield-halved"></i>
                <span>Produit 100% Naturel, sans additifs</span>
            </div>
            <div class="details-item">
                <i class="fa-solid fa-location-dot"></i>
                <span>Récolté artisanalement en Algérie</span>
            </div>
            <div class="details-item">
                <i class="fa-solid fa-check-double"></i>
                <span>Analyses de laboratoire validées</span>
            </div>
        </div>

        <button class="buy-btn" onclick="alert('Redirection vers la boutique NutriScope...')">
            Acheter sur NutriScope
        </button>
        
        <div style="margin-top: 20px; font-size: 0.8rem; color: #999;">
            <i class="fa-solid fa-lock"></i> Transaction sécurisée par NutriScope
        </div>
    </div>
</body>
</html>

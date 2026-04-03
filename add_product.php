<?php
/**
 * NutriScope API - Ajout de Produit
 * Endpoint pour la publication de produits authentiques.
 */

// Simulation de base de données (A remplacer par une connexion MySQL réelle)
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Récupération des données du formulaire
    $name = $_POST['name'] ?? 'Produit Inconnu';
    $price = $_POST['price'] ?? 0;
    
    // Génération d'un ID unique
    $productId = 'ns_' . time() . '_' . rand(100, 999);
    
    // Ici, vous inséreriez les données dans votre base de données SQL
    // $sql = "INSERT INTO products (id, name, price, ...) VALUES (...)";
    
    // Réponse de succès
    echo json_encode([
        'status' => 'success',
        'message' => 'Produit enregistré avec succès',
        'product_id' => $productId,
        'ocr_status' => 'verified',
        'url' => 'product.php?id=' . $productId
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Méthode non autorisée'
    ]);
}
?>

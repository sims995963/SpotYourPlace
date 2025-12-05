<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if ($username !== '' && $password !== '') {
        header("Location: accueil.html");
        exit();
    } else {
        echo "<h2>Veuillez remplir tous les champs.</h2>";
        echo '<a href="connexion.html">Retour</a>';
    }
} else {
    echo "<h2>Accès refusé : veuillez utiliser le formulaire.</h2>";
    echo '<a href="connexion.html">Retour</a>';
}
?>

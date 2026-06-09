# Instructions d'activation du Backend NutriScope

Ce fichier contient les étapes pour démarrer le serveur backend à chaque fois que vous souhaitez utiliser ou développer l'application.

---

## 📋 Prérequis
Avant de démarrer le backend, assurez-vous que :
1. **PostgreSQL** est démarré sur votre machine.
2. La base de données `nutriscope` existe et est accessible avec les identifiants configurés dans le fichier `backend/nutriscope_backend/.env` (Utilisateur : `postgres`, Mot de passe : `Nutri12`).

---

## 🚀 Étapes de démarrage sous Windows

### Étape 1 : Ouvrir le terminal
Ouvrez PowerShell (ou l'Invite de commandes CMD) et placez-vous dans le dossier `backend` du projet :
```powershell
cd D:\NutriDernierVersionFront\backend
```

### Étape 2 : Activer l'environnement virtuel (`venv`)
* **Avec PowerShell** :
  ```powershell
  .\venv\Scripts\Activate.ps1
  ```
  *(Si PowerShell affiche une erreur d'autorisation, exécutez d'abord : `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process`)*

* **Avec l'Invite de commandes (CMD)** :
  ```cmd
  .\venv\Scripts\activate.bat
  ```

Une fois activé, vous devriez voir `(venv)` écrit au début de votre ligne de commande.

### Étape 3 : Naviguer dans le dossier du projet Django
```powershell
cd nutriscope_backend
```

### Étape 4 : Lancer les migrations (optionnel)
Si vous avez fait des modifications sur la structure de la base de données, appliquez-les avec :
```powershell
python manage.py migrate
```

### Étape 5 : Lancer le serveur
Démarrez le serveur sur le port `8080` (le port requis par le frontend) :
```powershell
python manage.py runserver 8080
```

---

## 🛑 Arrêter le serveur
Pour arrêter le backend, allez dans le terminal et appuyez sur :
* **`Ctrl + C`** (ou `Ctrl + Break`)

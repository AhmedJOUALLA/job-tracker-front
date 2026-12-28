import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    // Indique a Laravel de repondre en JSON.
    // Sans lui, une erreur de validation peut renvoyer une redirection HTML au lieu d'un 422.
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => { // config.url / config.method / config.headers / config.data
  //config represente les informations de la requete que l'on va envoyer a Laravel.
  // localStorage : permet de stocker des informations dans le navigateur.
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    // Bearer: C'est le type d'authentification utilise pour transmettre un token au serveur.
  }

  return config; //Apres avoir eventuellement ajoute le token, on retourne la configuration modifiee.
});

export default api;

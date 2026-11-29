export const BASE_URL = "https://photo-sharing-nxih.onrender.com";

function fetchModel(url) {
  return fetch(BASE_URL + url).then((response) => {
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }
    return response.json();
  });
}

export default fetchModel;

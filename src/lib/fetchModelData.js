/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
function fetchModel(url) {
  // Phải có return để trả về Promise cho bên ngoài dùng .then()
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error("Error");
    return response.json();
  });
}

export default fetchModel;

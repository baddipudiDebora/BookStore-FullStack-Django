export function getJson(url, options = {}) {
  const { failOnStatusCode = true, qs, ...requestOptions } = options;
  return cy.request({
    method: 'GET',
    url,
    qs,
    failOnStatusCode,
    ...requestOptions,
  });
}

export function postJson(url, body, options = {}) {
  return cy.request({
    method: 'POST',
    url,
    body,
    failOnStatusCode: options.failOnStatusCode ?? true,
  });
}

export function updateJson(url, body, method = 'PUT', options = {}) {
  return cy.request({
    method,
    url,
    body,
    failOnStatusCode: options.failOnStatusCode ?? true,
  });
}

export function deleteRequest(url, options = {}) {
  return cy.request({
    method: 'DELETE',
    url,
    failOnStatusCode: options.failOnStatusCode ?? true,
  });
}

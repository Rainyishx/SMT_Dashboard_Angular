export const addonEnvironment = {
  // Use your production backend API & SSO endpoints
  SSO_ENDPOINT: 'https://api.example.com/api/auth',
  API_ROOT: 'https://api.example.com',
  TEST_AUTH_FLOW_COMPLETE: true,

  // Keycloak configuration (update with your actual deployment values)
  APP_ROOT: '/cp3-3/webapp-v2',
  KEYCLOAK_URL: 'https://keycloak.example.com/auth',  // remove `/auth` if using newer Keycloak (Quarkus)
  KEYCLOAK_REALM: 'myrealm',
  KEYCLOAK_CLIENT: 'webapp-v2',

  // Optional mock user for testing (not used in real Keycloak flow)
  DEV_TEST_USER: {
    id: 'prod-test-user',
    username: 'prodtester',
    email: 'prodtester@example.com',
    firstName: 'Prod',
    lastName: 'Tester'
  }
};

declare var require: any;

export const environment = {
  production: true,

  // Keep your existing dynamic runtime bindings
  env: ENV_CONFIG.ENVIRONMENT,
  apiUrl: ENV_CONFIG.API_URL,
  client: ENV_CONFIG.CLIENT,
  websocket: ENV_CONFIG.WEBSOCKET,
  prod_start_date: ENV_CONFIG.PROD_START_DATE,
  image_path: ENV_CONFIG.IMAGE_PATH,

  // 🔹 Merge addonEnvironment so all properties are available globally
  ...addonEnvironment
};

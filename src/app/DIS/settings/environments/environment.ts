export const addonEnvironment = {
  SSO_ENDPOINT: 'http://127.0.0.1:4000/api/auth',
  API_ROOT: 'http://127.0.0.1:4000',
  TEST_AUTH_FLOW_COMPLETE: false,

  // 🔹 Add missing values to satisfy Keycloak + AuthGuard references
  APP_ROOT: '/cp3-3/webapp-v2',
  KEYCLOAK_URL: 'http://127.0.0.1:8080/auth',
  KEYCLOAK_REALM: 'myrealm',
  KEYCLOAK_CLIENT: 'webapp-v2',
  DEV_TEST_USER: {
    id: 'dev-user',
    username: 'developer',
    email: 'developer@example.com',
    firstName: 'Dev',
    lastName: 'User'
  }
};

declare var require: any;

export const environment = {
  // Keep your existing dynamic bindings
  // appVersion: require('../../../../../package.json').version,
  env: ENV_CONFIG.ENVIRONMENT,
  apiUrl: ENV_CONFIG.API_URL,
  client: ENV_CONFIG.CLIENT,
  websocket: ENV_CONFIG.WEBSOCKET,
  prod_start_date: ENV_CONFIG.PROD_START_DATE,
  image_path: ENV_CONFIG.IMAGE_PATH,

  // 🔹 Merge addonEnvironment for runtime access
  ...addonEnvironment
};

// Mappls Maps Configuration Template
// Copy this file to secure-mappls.ts and add your actual API credentials

const MAPPLS_CREDENTIALS = {
  // Your Mappls API Key - Get this from https://developer.mappls.com/
  apiKey: "YOUR_MAPPLS_API_KEY_HERE",
  
  // Your Mappls Authentication Token - Get this from https://developer.mappls.com/
  authToken: "YOUR_MAPPLS_AUTH_TOKEN_HERE",
  
  // Optional: Your custom Map ID
  mapId: "YOUR_MAP_ID_HERE"
};

// Secure storage class for API credentials
class SecureMapplsConfig {
  private static instance: SecureMapplsConfig;
  private credentials: typeof MAPPLS_CREDENTIALS;

  private constructor() {
    this.credentials = MAPPLS_CREDENTIALS;
  }

  public static getInstance(): SecureMapplsConfig {
    if (!SecureMapplsConfig.instance) {
      SecureMapplsConfig.instance = new SecureMapplsConfig();
    }
    return SecureMapplsConfig.instance;
  }

  // Get API key
  public getApiKey(): string {
    return this.credentials.apiKey;
  }

  // Get auth token
  public getAuthToken(): string {
    return this.credentials.authToken;
  }

  // Get map ID
  public getMapId(): string | undefined {
    return this.credentials.mapId !== "YOUR_MAP_ID_HERE" ? this.credentials.mapId : undefined;
  }

  // Validate credentials
  public validateCredentials(): boolean {
    return (
      this.credentials.apiKey !== "YOUR_MAPPLS_API_KEY_HERE" &&
      this.credentials.authToken !== "YOUR_MAPPLS_AUTH_TOKEN_HERE" &&
      this.credentials.apiKey.length > 0 &&
      this.credentials.authToken.length > 0
    );
  }

  // Get all credentials
  public getCredentials() {
    if (!this.validateCredentials()) {
      throw new Error('Mappls API credentials not properly configured. Please update src/config/secure-mappls.ts with your actual credentials.');
    }
    
    return {
      apiKey: this.credentials.apiKey,
      authToken: this.credentials.authToken,
      mapId: this.getMapId()
    };
  }

  // Update credentials (for runtime updates if needed)
  public updateCredentials(newCredentials: Partial<typeof MAPPLS_CREDENTIALS>) {
    this.credentials = { ...this.credentials, ...newCredentials };
  }
}

// Export singleton instance
export const secureMapplsConfig = SecureMapplsConfig.getInstance();

// Export configuration constants
export const MAPPLS_CONFIG = {
  defaultCenter: [88.5, 27.5] as [number, number], // Sikkim center coordinates
  defaultZoom: 8,
  
  // Map styles available
  mapStyles: {
    STANDARD: 'standard',
    SATELLITE: 'satellite',
    TERRAIN: 'terrain',
    HYBRID: 'hybrid'
  },
  
  // Travel modes for routing
  travelModes: {
    DRIVING: 'driving',
    WALKING: 'walking',
    TRANSIT: 'transit'
  }
};

// Validation function to check if API keys are configured
export const validateMapplsConfig = (): boolean => {
  return secureMapplsConfig.validateCredentials();
};

// Get API credentials with validation
export const getMapplsCredentials = () => {
  return secureMapplsConfig.getCredentials();
};

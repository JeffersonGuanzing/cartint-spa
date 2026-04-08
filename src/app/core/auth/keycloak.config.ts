import Keycloak from "keycloak-js";
import { environment } from "../../../environments/environment-staging";

export const keycloakConfig: Keycloak.KeycloakConfig = {
    url: environment.KEYCLOAK.URL,
    realm: environment.KEYCLOAK.REALM,
    clientId: environment.KEYCLOAK.CLIENT_ID
}
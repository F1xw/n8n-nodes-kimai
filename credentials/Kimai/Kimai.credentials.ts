import {
    IAuthenticateGeneric,
    Icon,
    ICredentialTestRequest,
    ICredentialType,
    INodeProperties,
} from "n8n-workflow";

export class Kimai implements ICredentialType {
    name = "kimaiApi";
    displayName = "Kimai API";
    documentationUrl = "https://time.int.powerdoc365.com/api/docs";
    icon: Icon = "file:logo.png";
    properties: INodeProperties[] = [
        {
            displayName: "Kimai Base URL",
            name: "baseUrl",
            type: "string",
            default: "",
            placeholder: "https://time.int.powerdoc365.com",
        },
        {
            displayName: "API Token",
            name: "apiToken",
            type: "string",
            typeOptions: { password: true },
            default: "",
        },
    ];
    authenticate: IAuthenticateGeneric = {
        type: "generic",
        properties: {
            headers: {
                Authorization: '={{"Bearer " + $credentials.apiToken}}',
            },
        },
    };
    test: ICredentialTestRequest = {
        request: {
            baseURL: "={{$credentials?.baseUrl}}",
            url: "/api/users/me",
        },
    };
}

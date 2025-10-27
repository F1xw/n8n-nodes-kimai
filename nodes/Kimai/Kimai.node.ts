import { INodeType, INodeTypeDescription } from "n8n-workflow";
import {
    N8NPropertiesBuilder,
    N8NPropertiesBuilderConfig,
} from "@devlikeapro/n8n-openapi-node";
import * as doc from "./openapi.json";

const config: N8NPropertiesBuilderConfig = {};
const parser = new N8NPropertiesBuilder(doc, config);
const properties = parser.build();

export class Kimai implements INodeType {
    description: INodeTypeDescription = {
        displayName: "Kimai",
        name: "kimai",
        icon: "file:logo.png",
        group: ["transform"],
        version: 1,
        subtitle:
            '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
        description: "Interact with the Kimai API",
        defaults: {
            name: "Kimai",
        },
        inputs: ["main"],
        outputs: ["main"],
        credentials: [
            {
                name: "kimaiApi",
                required: true,
            },
        ],
        requestDefaults: {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            baseURL: "={{$credentials.baseUrl}}",
        },
        properties: properties,
    };
}

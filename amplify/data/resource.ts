import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  chatWithAssistant: a
    .query()
    .arguments({
      conversationHistory: a.string().required(),
      cartContents: a.string().required(),
    })
    .returns(a.string())
    .authorization((allow) => [allow.publicApiKey()])
    .handler(
      a.handler.custom({
        dataSource: 'bedrockDataSource',
        entry: './chatWithAssistant.js',
      })
    ),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 365,
    },
  },
});

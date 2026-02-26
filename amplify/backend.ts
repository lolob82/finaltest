import { defineBackend } from '@aws-amplify/backend';
import { data } from './data/resource.js';
import { Policy, PolicyStatement, Effect, ServicePrincipal, Role } from 'aws-cdk-lib/aws-iam';

const backend = defineBackend({
  data,
});

// Get the GraphQL API from the data resource
const { cfnGraphqlApi, graphqlApi } = backend.data.resources;

// Create IAM role for Bedrock access
const bedrockRole = new Role(backend.data.stack, 'BedrockDataSourceRole', {
  assumedBy: new ServicePrincipal('appsync.amazonaws.com'),
});

bedrockRole.addToPolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ['bedrock:InvokeModel'],
    resources: [
      `arn:aws:bedrock:*:${backend.data.stack.account}:inference-profile/us.amazon.nova-pro-v1:0`,
    ],
  })
);

// Add HTTP data source for Bedrock
const bedrockDataSource = graphqlApi.addHttpDataSource(
  'bedrockDataSource',
  `https://bedrock-runtime.${backend.data.stack.region}.amazonaws.com`,
  {
    authorizationConfig: {
      signingRegion: backend.data.stack.region,
      signingServiceName: 'bedrock',
    },
  }
);

// Set the service role ARN
const cfnDataSource = bedrockDataSource.node.defaultChild as any;
cfnDataSource.serviceRoleArn = bedrockRole.roleArn;

export default backend;

import * as appsync from 'aws-cdk-lib/aws-appsync';
import * as iam from 'aws-cdk-lib/aws-iam';

export function addBedrockDataSource(graphqlApi: appsync.IGraphqlApi, cfnGraphqlApi: appsync.CfnGraphqlApi) {
  // Get the stack from the GraphQL API
  const stack = graphqlApi.stack;

  // Create IAM role for Bedrock access
  const bedrockRole = new iam.Role(stack, 'BedrockDataSourceRole', {
    assumedBy: new iam.ServicePrincipal('appsync.amazonaws.com'),
  });

  bedrockRole.addToPolicy(
    new iam.PolicyStatement({
      effect: iam.Effect.ALLOW,
      actions: ['bedrock:InvokeModel'],
      resources: [
        `arn:aws:bedrock:*:${stack.account}:inference-profile/us.amazon.nova-pro-v1:0`,
      ],
    })
  );

  // Add HTTP data source for Bedrock
  const bedrockDataSource = graphqlApi.addHttpDataSource(
    'bedrockDataSource',
    `https://bedrock-runtime.${stack.region}.amazonaws.com`,
    {
      authorizationConfig: {
        signingRegion: stack.region,
        signingServiceName: 'bedrock',
      },
    }
  );

  bedrockDataSource.node.addDependency(bedrockRole);
  
  // Grant the data source the role
  const cfnDataSource = bedrockDataSource.node.defaultChild as appsync.CfnDataSource;
  cfnDataSource.serviceRoleArn = bedrockRole.roleArn;

  return bedrockDataSource;
}

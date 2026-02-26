# NatureMama Heritage - Deployment Guide

This guide walks you through deploying the NatureMama Heritage website with the AI-powered shopping assistant chatbot using AWS Amplify Gen 2 and Amazon Bedrock Nova Pro.

## Prerequisites

Before you begin, ensure you have:
- Node.js 18.x or later installed
- An AWS account with appropriate permissions
- AWS CLI installed on your machine

## Step 1: Install Dependencies

First, install all required npm packages including the tsx dev dependency:

```bash
npm install
```

This will install:
- AWS Amplify packages (@aws-amplify/backend, aws-amplify)
- React and related dependencies
- tsx (TypeScript executor for Amplify backend)

## Step 2: Configure AWS Credentials

You need to configure AWS credentials so Amplify can deploy resources to your AWS account.

### Option A: Using AWS CLI (Recommended)

1. Install AWS CLI if you haven't already:
   - macOS: `brew install awscli`
   - Or download from: https://aws.amazon.com/cli/

2. Configure your credentials:
```bash
aws configure
```

Enter your:
- AWS Access Key ID
- AWS Secret Access Key
- Default region (e.g., `us-east-1`)
- Default output format (e.g., `json`)

### Option B: Using Environment Variables

Alternatively, set environment variables:
```bash
export AWS_ACCESS_KEY_ID=your_access_key
export AWS_SECRET_ACCESS_KEY=your_secret_key
export AWS_DEFAULT_REGION=us-east-1
```

### Verify Your Credentials

Test that your credentials work:
```bash
aws sts get-caller-identity
```

You should see your AWS account information.

## Step 3: Bootstrap AWS CDK

Amplify Gen 2 uses AWS CDK under the hood. You need to bootstrap CDK in your AWS account and region:

```bash
npx cdk bootstrap aws://ACCOUNT-ID/REGION
```

Replace:
- `ACCOUNT-ID` with your AWS account ID (from `aws sts get-caller-identity`)
- `REGION` with your desired region (e.g., `us-east-1`)

Example:
```bash
npx cdk bootstrap aws://123456789012/us-east-1
```

This creates the necessary S3 buckets and IAM roles for CDK deployments.

## Step 4: Enable Amazon Nova Pro in Bedrock

The chatbot uses Amazon Nova Pro model through Bedrock. You must enable model access:

1. Open the AWS Console and navigate to Amazon Bedrock
2. Go to "Model access" in the left sidebar
3. Click "Enable specific models" or "Manage model access"
4. Find "Amazon Nova Pro" in the list
5. Check the box next to it
6. Click "Request model access" or "Save changes"
7. Wait for approval (usually instant for Nova models)

**Important**: Make sure you enable Nova Pro in the same region where you'll deploy Amplify.

## Step 5: Clear Stale CDK Cache (If Needed)

If you've previously attempted deployments or are encountering issues, clear the CDK cache:

```bash
# Remove Amplify cache
rm -rf .amplify

# Remove CDK output
rm -rf cdk.out

# Remove node_modules and reinstall (optional, if issues persist)
rm -rf node_modules
npm install
```

## Step 6: Deploy the Amplify Sandbox

Now you're ready to deploy! Amplify Gen 2 uses a "sandbox" environment for development:

```bash
npx ampx sandbox
```

This command will:
1. Compile your TypeScript backend code
2. Create an AppSync GraphQL API with API key authentication
3. Set up the Bedrock HTTP data source
4. Deploy all necessary IAM roles and permissions
5. Generate `amplify_outputs.json` with your API configuration

**What to expect:**
- First deployment takes 3-5 minutes
- You'll see progress updates in the terminal
- The sandbox stays running and watches for changes
- Press `Ctrl+C` to stop the sandbox when done

**Successful deployment shows:**
```
✅ Sandbox deployed successfully
📝 amplify_outputs.json generated
🔗 GraphQL endpoint: https://xxxxx.appsync-api.us-east-1.amazonaws.com/graphql
🔑 API Key: da2-xxxxxxxxxxxxxxxxxxxxx
```

## Step 7: Start the Development Server

Open a NEW terminal window (keep the sandbox running) and start React:

```bash
npm start
```

The website will open at `http://localhost:3000`

## Step 8: Test the Chatbot

1. Click the chat bubble icon in the bottom-right corner
2. Try these test queries:
   - "Hello, what products do you have?"
   - "I need something for stress"
   - "Add Energy Boost Complex to my cart"
   - "Add 3 Kids Vitality Gummies"
   - "Show me my cart"
   - "Take me to the products page"

The chatbot should:
- Respond with product recommendations
- Add items to your cart (check the cart icon in navbar)
- Support bulk additions with quantities
- Navigate to different pages

## Troubleshooting

### Issue: "Module not found: Error: Can't resolve '../amplify_outputs.json'"

**Solution**: The sandbox hasn't finished deploying yet. Wait for the sandbox to complete and generate `amplify_outputs.json`.

### Issue: "Access Denied" or "UnauthorizedException"

**Solution**: 
1. Check your AWS credentials: `aws sts get-caller-identity`
2. Ensure you have permissions to create AppSync, IAM, and Bedrock resources
3. Verify you're using the correct AWS region

### Issue: "Bedrock model not found" or "ValidationException"

**Solution**:
1. Go to AWS Bedrock console
2. Enable Amazon Nova Pro model access
3. Wait a few minutes for activation
4. Redeploy the sandbox

### Issue: CDK Bootstrap errors

**Solution**:
```bash
# Clear CDK cache
rm -rf ~/.cdk.staging
rm -rf cdk.out

# Bootstrap again
npx cdk bootstrap aws://ACCOUNT-ID/REGION
```

### Issue: Chatbot returns errors or doesn't respond

**Solution**:
1. Check browser console for errors (F12)
2. Verify `amplify_outputs.json` exists in the root directory
3. Ensure the sandbox is still running
4. Check that Nova Pro is enabled in Bedrock console
5. Restart both the sandbox and React dev server

### Issue: "Cannot find module 'tsx'"

**Solution**:
```bash
npm install --save-dev tsx
```

## Production Deployment

When ready for production, deploy to Amplify Hosting:

### Option 1: Deploy via Amplify Console

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to AWS Amplify Console
3. Click "New app" → "Host web app"
4. Connect your repository
5. Amplify will auto-detect the configuration
6. Click "Save and deploy"

### Option 2: Deploy via CLI

```bash
# Create a production branch
npx ampx generate outputs --branch main

# Deploy
npx ampx pipeline-deploy --branch main
```

## Environment Variables

For production, you may want to configure:

- `REACT_APP_API_REGION`: AWS region for API calls
- `REACT_APP_ENABLE_CHATBOT`: Toggle chatbot on/off

Add these in Amplify Console under "Environment variables".

## Cost Considerations

Running this application incurs AWS costs:

- **AppSync API**: ~$4 per million requests + data transfer
- **Amazon Bedrock Nova Pro**: ~$0.80 per 1M input tokens, ~$3.20 per 1M output tokens
- **Amplify Hosting**: Free tier available, then ~$0.15/GB served
- **S3 Storage**: Minimal costs for static assets

**Estimated monthly cost for low traffic**: $5-20/month

## Security Best Practices

1. **API Key Rotation**: The API key expires in 365 days. Set a reminder to rotate it.
2. **Rate Limiting**: Consider adding rate limiting to prevent abuse
3. **CORS**: Configure CORS properly in production
4. **Monitoring**: Set up CloudWatch alarms for API errors and costs

## Next Steps

- Add user authentication with Amplify Auth
- Implement order processing and payment
- Add analytics to track chatbot usage
- Set up CI/CD pipeline for automated deployments
- Configure custom domain name

## Support

For issues:
- AWS Amplify Docs: https://docs.amplify.aws/react/
- Amazon Bedrock Docs: https://docs.aws.amazon.com/bedrock/
- GitHub Issues: [Your repository URL]

---

**Congratulations!** Your NatureMama Heritage website with AI shopping assistant is now live! 🎉

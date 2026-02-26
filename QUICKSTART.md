# Quick Start Guide

Get your NatureMama Heritage website running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check if AWS CLI is installed
aws --version

# Check if you're logged into AWS
aws sts get-caller-identity
```

## Fast Setup (5 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure AWS (if not already done)
```bash
aws configure
# Enter your AWS credentials when prompted
```

### 3. Bootstrap CDK (one-time setup)
```bash
# Get your account ID
aws sts get-caller-identity

# Bootstrap (replace ACCOUNT-ID and REGION)
npx cdk bootstrap aws://ACCOUNT-ID/us-east-1
```

### 4. Enable Amazon Nova Pro
1. Go to AWS Console → Amazon Bedrock
2. Click "Model access" in sidebar
3. Enable "Amazon Nova Pro"
4. Wait for approval (usually instant)

### 5. Deploy & Run
```bash
# Terminal 1: Start Amplify sandbox
npx ampx sandbox

# Terminal 2: Start React (after sandbox is ready)
npm start
```

## Test the Chatbot

Open `http://localhost:3000` and click the chat bubble. Try:
- "What products do you have?"
- "Add Energy Boost Complex to cart"
- "Add 3 Kids Vitality Gummies"

## Common Issues

**"Can't resolve amplify_outputs.json"**
→ Wait for sandbox to finish deploying (3-5 minutes)

**"Access Denied"**
→ Run `aws configure` and enter valid credentials

**"Bedrock model not found"**
→ Enable Nova Pro in Bedrock console

**Chatbot not responding**
→ Check browser console (F12) for errors

## Stop Everything

```bash
# Stop React dev server
Ctrl+C in Terminal 2

# Stop Amplify sandbox
Ctrl+C in Terminal 1
```

## Clean Restart

If things aren't working:
```bash
# Clear cache
rm -rf .amplify cdk.out node_modules

# Reinstall
npm install

# Redeploy
npx ampx sandbox
```

## Next Steps

- Read [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions
- Read [LOCAL-SETUP-GUIDE.md](./LOCAL-SETUP-GUIDE.md) for local development
- Read [DESIGN-GUIDE.md](./DESIGN-GUIDE.md) for design system details

---

Need help? Check the full [DEPLOYMENT.md](./DEPLOYMENT.md) guide!

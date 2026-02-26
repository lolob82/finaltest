# 🚀 NatureMama Heritage - Complete Deployment Guide

This guide will walk you through deploying your complete e-commerce website with order processing, email confirmations, and database storage.

## 📋 What You'll Deploy

- **Frontend**: React website hosted on AWS Amplify
- **Backend API**: API Gateway + Lambda function for order processing
- **Database**: DynamoDB table to store orders
- **Email Service**: Amazon SES for order confirmations
- **AI Chatbot**: Amazon Bedrock with Nova Pro model

---

## ⚙️ Prerequisites

Before starting, make sure you have:

1. **AWS Account** with administrator access
2. **Node.js 18+** installed on your computer
3. **AWS CLI** installed and configured
4. **Git** installed (optional, for version control)

---

## 📝 Step-by-Step Deployment

### STEP 1: Verify Your Email in Amazon SES

Amazon SES requires you to verify your sender email address before sending emails.

1. **Open AWS Console** and go to **Amazon SES** (Simple Email Service)
2. Make sure you're in the **us-east-1** region (top-right corner)
3. Click **Verified identities** in the left menu
4. Click **Create identity**
5. Select **Email address**
6. Enter your business email: `hello@naturemama.com` (or your actual email)
7. Click **Create identity**
8. **Check your email inbox** for a verification email from AWS
9. Click the verification link in the email
10. Wait for the status to show **Verified** (refresh the page)

**Important**: If you're in the SES Sandbox (new accounts), you can only send emails to verified addresses. To send to any customer email, you need to request production access:
- Click **Account dashboard** in SES
- Click **Request production access**
- Fill out the form explaining your use case
- Wait for approval (usually 24 hours)

---

### STEP 2: Deploy the Backend with CloudFormation

This will create your API, Lambda function, and DynamoDB table.

1. **Open AWS Console** and go to **CloudFormation**
2. Make sure you're in **us-east-1** region
3. Click **Create stack** → **With new resources (standard)**
4. Under **Specify template**:
   - Select **Upload a template file**
   - Click **Choose file**
   - Select the `cloudformation-template.yaml` file from your project folder
   - Click **Next**
5. **Stack name**: Enter `NatureMamaOrderSystem`
6. **Parameters**:
   - **SenderEmail**: Enter the email you verified in Step 1 (e.g., `hello@naturemama.com`)
   - Click **Next**
7. **Configure stack options**: Leave defaults, click **Next**
8. **Review**:
   - Scroll to the bottom
   - Check the box: ☑️ **I acknowledge that AWS CloudFormation might create IAM resources**
   - Click **Submit**
9. **Wait for deployment** (5-10 minutes)
   - Status will change from `CREATE_IN_PROGRESS` to `CREATE_COMPLETE`
   - If it fails, check the **Events** tab for error details

10. **Get your API URL**:
    - Click on the **Outputs** tab
    - Copy the **APIEndpoint** value (looks like: `https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod`)
    - **Save this URL** - you'll need it in Step 4

---

### STEP 3: Enable Amazon Nova Pro in Bedrock

This enables the AI chatbot model.

1. **Open AWS Console** and go to **Amazon Bedrock**
2. Make sure you're in **us-east-1** region
3. Click **Model access** in the left menu
4. Click **Manage model access** (orange button)
5. Find **Amazon Nova Pro** in the list
6. Check the box next to it
7. Click **Request model access** at the bottom
8. Wait for approval (usually instant for Nova models)
9. Verify the status shows **Access granted**

---

### STEP 4: Configure Your Website

Now we'll set up the configuration file for your website.

1. **Open your project folder** in a text editor or IDE
2. **Find the file** `.env.example`
3. **Copy it** and rename the copy to `.env`
4. **Edit the `.env` file** with your information:

```env
# AWS Region (do not change)
REACT_APP_AWS_REGION=us-east-1

# API Gateway URL (from Step 2, Outputs tab)
REACT_APP_API_URL=https://YOUR-API-ID.execute-api.us-east-1.amazonaws.com/prod

# Your verified sender email (from Step 1)
REACT_APP_SENDER_EMAIL=hello@naturemama.com

# Company information (customize as needed)
REACT_APP_COMPANY_NAME=NatureMama Heritage
REACT_APP_COMPANY_EMAIL=hello@naturemama.com
REACT_APP_COMPANY_PHONE=+33 1 23 45 67 89
```

5. **Replace** `YOUR-API-ID` with your actual API URL from Step 2
6. **Save the file**

**Important**: Never commit the `.env` file to Git (it's already in `.gitignore`)

---

### STEP 5: Install Dependencies

Open your terminal/command prompt and run:

```bash
# Navigate to your project folder
cd naturemama-heritage

# Install all required packages
npm install
```

Wait for the installation to complete (2-3 minutes).

---

### STEP 6: Test Locally

Before deploying, let's test everything works locally.

**Terminal 1 - Start the Amplify Sandbox (for AI chatbot):**
```bash
npx ampx sandbox
```

Wait for it to show "Sandbox deployed successfully" (3-5 minutes first time).

**Terminal 2 - Start the React development server:**
```bash
npm start
```

Your website will open at `http://localhost:3000`

**Test the following:**

1. ✅ Browse products
2. ✅ Add items to cart
3. ✅ Go to cart and click "Proceed to Checkout"
4. ✅ Fill out the checkout form with test data
5. ✅ Submit the order
6. ✅ Check your email for the confirmation (if SES is in production mode)
7. ✅ Test the AI chatbot (click the chat bubble)

**Check the order in DynamoDB:**
1. Go to AWS Console → DynamoDB
2. Click **Tables** → **NatureMamaOrders**
3. Click **Explore table items**
4. You should see your test order!

---

### STEP 7: Deploy to AWS Amplify Hosting

Now let's deploy your website to the cloud!

#### Option A: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR-USERNAME/naturemama-heritage.git
   git push -u origin main
   ```

2. **Open AWS Console** → **AWS Amplify**
3. Click **New app** → **Host web app**
4. Select **GitHub** and authorize AWS Amplify
5. Select your repository and branch (`main`)
6. Click **Next**
7. **App name**: `naturemama-heritage`
8. **Environment variables**: Add these:
   - `REACT_APP_AWS_REGION` = `us-east-1`
   - `REACT_APP_API_URL` = Your API URL from Step 2
   - `REACT_APP_SENDER_EMAIL` = Your verified email
   - `REACT_APP_COMPANY_NAME` = `NatureMama Heritage`
   - `REACT_APP_COMPANY_EMAIL` = Your email
   - `REACT_APP_COMPANY_PHONE` = Your phone
9. Click **Next** → **Save and deploy**
10. Wait for deployment (10-15 minutes)
11. Your website will be live at: `https://main.xxxxx.amplifyapp.com`

#### Option B: Deploy via CLI

```bash
# Deploy the Amplify backend
npx ampx pipeline-deploy --branch main

# Build the React app
npm run build

# The build folder can be deployed to any hosting service
```

---

## 🎉 You're Done!

Your website is now live with:
- ✅ Full e-commerce functionality
- ✅ Order processing with email confirmations
- ✅ Orders stored in DynamoDB
- ✅ AI-powered shopping assistant
- ✅ Secure payment-ready infrastructure

---

## 📊 Monitoring Your Orders

### View Orders in DynamoDB

1. Go to **AWS Console** → **DynamoDB**
2. Click **Tables** → **NatureMamaOrders**
3. Click **Explore table items**
4. You'll see all orders with:
   - Order ID
   - Customer information
   - Cart items
   - Total amount
   - Order date

### View Order Processing Logs

1. Go to **AWS Console** → **CloudWatch**
2. Click **Log groups**
3. Find `/aws/lambda/NatureMamaOrderProcessor`
4. Click on the latest log stream
5. You'll see detailed logs of each order processed

### Monitor API Usage

1. Go to **AWS Console** → **API Gateway**
2. Click **NatureMamaOrderAPI**
3. Click **Dashboard** to see:
   - Number of API calls
   - Latency
   - Error rates

---

## 🔧 Troubleshooting

### Problem: "API URL not configured" error

**Solution**: Make sure you created the `.env` file and added the correct API URL from CloudFormation outputs.

### Problem: Email not received

**Solutions**:
1. Check your spam folder
2. Verify the email address in SES is verified
3. If in SES Sandbox, verify the recipient email too
4. Check CloudWatch logs for the Lambda function for errors

### Problem: Order not saved to DynamoDB

**Solution**: 
1. Check CloudWatch logs for the Lambda function
2. Verify the IAM role has DynamoDB permissions
3. Check the DynamoDB table exists in us-east-1

### Problem: Chatbot not working

**Solutions**:
1. Make sure you ran `npx ampx sandbox`
2. Check that `amplify_outputs.json` exists
3. Verify Nova Pro is enabled in Bedrock
4. Check browser console for errors (F12)

### Problem: CloudFormation stack failed

**Solutions**:
1. Check the **Events** tab for error details
2. Common issues:
   - Email not verified in SES
   - Insufficient IAM permissions
   - Resource limits reached
3. Delete the failed stack and try again

---

## 💰 Cost Estimate

Running this application will cost approximately:

- **API Gateway**: ~$3.50 per million requests
- **Lambda**: ~$0.20 per million requests (first 1M free)
- **DynamoDB**: ~$1.25 per million writes (first 25GB free)
- **SES**: $0.10 per 1,000 emails
- **Amplify Hosting**: $0.15 per GB served (first 15GB free)
- **Bedrock Nova Pro**: ~$0.80 per 1M input tokens, ~$3.20 per 1M output tokens

**Estimated monthly cost for low traffic**: $5-20/month

---

## 🔒 Security Best Practices

1. **Never commit `.env` file** to version control
2. **Rotate API keys** regularly
3. **Enable CloudWatch alarms** for unusual activity
4. **Use HTTPS only** (Amplify provides this automatically)
5. **Request SES production access** to avoid sandbox limitations
6. **Set up billing alerts** in AWS to monitor costs
7. **Enable MFA** on your AWS account

---

## 📞 Need Help?

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Review AWS CloudWatch logs for detailed error messages
3. Verify all configuration in the `.env` file
4. Make sure you're using the **us-east-1** region for all services

---

## 🎯 Next Steps

Now that your site is live, consider:

1. **Add payment processing** (Stripe, PayPal)
2. **Set up a custom domain** in Amplify
3. **Add user authentication** for order tracking
4. **Implement inventory management**
5. **Add analytics** (Google Analytics)
6. **Set up automated backups** for DynamoDB
7. **Create a staging environment** for testing

---

**Congratulations! Your NatureMama Heritage e-commerce website is now live! 🌿**
